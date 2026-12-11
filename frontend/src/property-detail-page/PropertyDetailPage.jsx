import { useParams, useLocation } from 'react-router';
import { useEffect, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { fetchPropertyDetail, fetchOpenhouseDetail } from '../api/client';
import { createFullAddress } from '../common/createFullAddress.js';
import { PropertyImageGallery } from './components/property-image-gallery/PropertyImageGallery.jsx';
import { Openhouse } from './components/openhouse/Openhouse.jsx';
import { PropertyMap } from './components/property-map/PropertyMap.jsx';
import { DetailSection } from './components/detail-section/DetailSection.jsx';
import { errorBoundaryMessage } from '../common/errorBoundaryMessage.jsx';
import styles from './PropertyDetailPage.module.css';

// TODO: Add more descriptions to the page.
export default function PropertyDetailPage() {
    const [propDetails, setPropDetails] = useState({})
    const [photoGallery, setPhotoGallery] = useState([]);
    const [openhouseDetails, setOpenhouseDetails] = useState([]);
	const [detailSections, setDetailSections] = useState([]);

    const { id } = useParams();
    const thisPage = useLocation();

    // Scroll to top of the page on first navigation.
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [thisPage]);

    // Fetch details of a property.
    useEffect(() => {
        const fetchPropDetail = async () => {
			const header = 'Hear More';
            const detail = await fetchPropertyDetail(id);
			const sections = [];


            const photos = detail.L_Photos ? JSON.parse(detail.L_Photos) : 'Photo Unavailable';
            const price = detail.L_SystemPrice ? parseInt(detail.L_SystemPrice).toLocaleString('en-us') : 'N/A';
            const address = detail.L_Address;
            const city = detail.L_City;
            const zip = detail.L_Zip;
            const state = detail.L_State;
            const beds = detail.L_Keyword2? parseInt(detail.L_Keyword2) : 'N/A';
            const baths = detail.LM_Dec_3 ? parseInt(detail.LM_Dec_3) : 'N/A';
            const sqft = detail.LM_Int2_3 ? parseInt(detail.LM_Int2_3) : 'N/A';
            const year = detail.YearBuilt ? detail.YearBuilt : 'N/A';
            const description = detail.L_Remarks;
            const latitude = detail.LMD_MP_Latitude;
            const longitude = detail.LMD_MP_Longitude;

            const fullAddress = createFullAddress(address, city, state, zip);

            setPropDetails({
                price: price, 
                address: fullAddress, 
                beds: beds, 
                baths: baths, 
                sqft: sqft, 
                year: year,
                description: description,
                latitude: latitude,
                longitude: longitude,
                json: JSON.stringify(detail)});
            
            setPhotoGallery(photos === 'Photo Unavailable' ? [] : photos);

			if (description) {
				sections.push(<DetailSection key={header} header={header} details={description}></DetailSection>)
			}
			
			setDetailSections(sections);
        }

        fetchPropDetail();

    }, [id]);


    // Fetch openhouse information of a property.
    useEffect(() => {
        const getOpenhouseDetail = async () => {
        const detail = await fetchOpenhouseDetail(id);
		let openhouses = [];

			if (detail.length === 0) {
				openhouses.push(<Openhouse key={0} details={{isInfo: false, listingId: 0}}></Openhouse>)
			}
			else {

				for (let i = 0; i < detail.length; i++) {
					const listingId = detail[i].ListingId;
					const status = detail[i].OpenHouseStatus;
					const type = detail[i].OpenHouseType;
					const startTime = detail[i].OpenHouseStartTime ? new Date(detail[i].OpenHouseStartTime).toLocaleTimeString('en-US', {timeStyle: 'short'}) : 'N/A';
					const endTime = detail[i].OpenHouseEndTime ? new Date(detail[i].OpenHouseEndTime).toLocaleTimeString('en-US', {timeStyle: 'short'}) : 'N/A';
					const date = detail[i].OpenHouseDate ? new Date(detail[i].OpenHouseDate).toLocaleDateString('en-US') : 'N/A'; 
					const agentFirstName = detail[i].ShowingAgentFirstName ? detail[i].ShowingAgentFirstName : 'N/A';
					const agentLastName = detail[i].ShowingAgentLastName ? detail[i].ShowingAgentLastName : 'N/A';

					let currOpenhouse = {
						isInfo: true,
						listingId: listingId,
						status: status, 
						type: type, 
						startTime: startTime, 
						endTime: endTime,
						date: date,
						agentFirstName: agentFirstName,
						agentLastName: agentLastName
					}

					openhouses.push(<Openhouse key={currOpenhouse.listingId} details={currOpenhouse}></Openhouse>)
				}
			}

			setOpenhouseDetails(openhouses);
		}

        getOpenhouseDetail();
	}, [id]);


    return (
    <ErrorBoundary fallback={errorBoundaryMessage()}>
        <PropertyImageGallery photos={photoGallery} />
        <div id={styles.detail_body}>
			<div id={styles.header}>
				<div id={styles.sub_header_div}>
					<div id={styles.price_div}>
						<h1  className={styles.sub_header}><b>${propDetails.price}</b></h1>
					</div>
					<div id={styles.main_feat_div}>
						<h1 id={styles.main_feat} className={styles.sub_header}><b>Beds:</b> {propDetails.beds} | <b>Baths:</b> {propDetails.baths} | <b>Sqft:</b> {propDetails.sqft}<br></br></h1>
					</div>
				</div>
				<h2 id={styles.address}>{propDetails.address}</h2>
			</div>
			{detailSections}
			{openhouseDetails}
            <hr></hr>
            <PropertyMap latitude={propDetails.latitude} longitude={propDetails.longitude} />
        </div>
    </ErrorBoundary>);
}
