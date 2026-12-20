import { useParams, useLocation } from 'react-router';
import { useEffect, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { fetchPropertyDetail, fetchOpenhouseDetail } from '../../api/client';
import { createFullAddress } from '../../utils/createFullAddress.js';
import { yesOrNo } from '../../utils/yesOrNo.js';
import { normalizeString } from '../../utils/normalizeString.js';
import { PropertyImageGallery } from './components/property-image-gallery/PropertyImageGallery.jsx';
import { Openhouse } from './components/openhouse/Openhouse.jsx';
import { PropertyMap } from './components/property-map/PropertyMap.jsx';
import { DetailSection } from './components/detail-section/DetailSection.jsx';
import { Contact } from './components/contact/Contact.jsx';
import { errorBoundaryMessage } from '../../utils/errorBoundaryMessage.jsx';
import styles from './PropertyDetailPage.module.css';

/**
 * The component to display the detail page of a property.
 */
export default function PropertyDetailPage() {
    const [photoGallery, setPhotoGallery] = useState([]);
	const [mainDetailSection, setMainDetailSection] = useState(<></>);
	const [detailSections, setDetailSections] = useState([]);
	const [coordinates, setCoordinates] = useState({ latitude: null, longitude: null });
    const [openhouseDetails, setOpenhouseDetails] = useState([]);
	const [contactInformation, setContactInformation] = useState({});
	const [contactDisplay, setContactDisplay] = useState({ position: 'sticky' });

    const { id } = useParams();
    const thisPage = useLocation();

    // Scroll to top of the page on first navigation.
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [thisPage]);

    // Fetch details of a property.
    useEffect(() => {
        const fetchPropDetail = async () => {
            const details = await fetchPropertyDetail(id);
			const sections = [];

			// Photo gallery.
			setPhotoGallery(details.L_Photos ? JSON.parse(details.L_Photos) : [])

			// Main details.
			const mainDetails = {
				price: details.L_SystemPrice ? parseInt(details.L_SystemPrice).toLocaleString('en-us') : 'N/A',
				address: createFullAddress(details.L_Address, details.L_City, details.L_Zip, details.L_State),
				beds: details.L_Keyword2 || parseInt(details.L_Keyword2) === 0 ? parseInt(details.L_Keyword2) : 'N/A',
				baths: details.LM_Dec_3 || parseInt(details.LM_Dec_3) === 0  ? parseInt(details.LM_Dec_3) : 'N/A',
				sqft: details.LM_Int2_3 || parseInt(details.LM_Int2_3) === 0 ? parseInt(details.LM_Int2_3) : 'N/A',
			};
			setMainDetailSection(createMainDetailSection(mainDetails));

			// 'Hear More' (description) section.
            const description = details.L_Remarks;
			sections.push(createDescriptionSection(description));

			// 'Features' section.
			const features = {
				bedrooms: parseInt(details.L_Keyword2),
				mainLevelBedrooms: parseInt(details.MainLevelBedrooms),
				bathrooms: parseInt(details.LM_Dec_3),
				halfBathrooms: parseInt(details.BathroomsHalf),
				roomTypes: details.RoomType,
				garage: yesOrNo(details.GarageYN),
				attachedGarage: yesOrNo(details.AttachedGarageYN),
				garageCapacity: parseInt(details.L_Keyword5),
				privatePool: yesOrNo(details.PoolPrivateYN),
				heating: details.Heating,
				cooling: details.Cooling,
				fireplace: yesOrNo(details.FireplaceYN),
				fireplaceFeatures: details.FireplaceFeatures,
				attachedProperty: yesOrNo(details.PropertyAttachedYN),
				appliances: details.Appliances,
				interiorFeatures: details.InteriorFeatures,
				patioAndPorchFeatures: details.PatioAndPorchFeatures,
				lotFeatures: details.LotFeatures,
				securityFeatures: details.SecurityFeatures,
				spaFeatures: details.SpaFeatures,
				view: details.View
			};
			sections.push(createDetailSection(features, 'Features'));
			
			// 'Facts' section.
			const facts = {
				yearBuilt: parseInt(details.YearBuilt),
				occupantType: details.OccupantType,
				buildingType: details.L_Type_,
				levels: details.L_Keyword7,
				totalStories: parseInt(details.StoriesTotal),
				entryLocation: details.EntryLocation,
				openParkingSpaces: parseInt(details.OpenParkingSpaces),
				lotSize: details.LotSizeSquareFeet ? `${details.LotSizeSquareFeet} sqft` : '',
				commonWalls: details.CommonWalls,
				waterSource: details.WaterSource,
				hoa: yesOrNo(details.AssociationYN),
				hoaAmenities: details.AssociationAmenities,
				disclosures: details.Disclosures
			};
			sections.push(createDetailSection(facts, 'Facts'));
			
			// 'Construction' section.
			const construction = {
				architecturalStyle: details.ArchitecturalStyle,
				flooring: details.Flooring,
				fencing: details.Fencing,
				roof: details.Roof,
				humanModified: yesOrNo(details.HumanModifiedYN),
				newConstruction: yesOrNo(details.NewConstructionYN)
			};
			sections.push(createDetailSection(construction, 'Construction'));
						
			// 'Community' section.
			const community = {
				subdivision: details.LM_char10_70,
				communityFeatures: details.CommunityFeatures,
				highSchoolDistrict: details.HighSchoolDistrict,
				seniorCommunity: yesOrNo(details.SeniorCommunityYN)
			};
			sections.push(createDetailSection(community, 'Community'));

			// 'Finance' section.
			const finance = {
				previousListPrice: details.PreviousListPrice ? `$${parseInt(details.PreviousListPrice).toLocaleString('en-US')}` : '',
				listingTerms: details.ListingTerms,
				landLease: yesOrNo(details.LandLeaseYN),
				hoaFee: details.AssociationFee ? `$${parseInt(details.AssociationFee).toLocaleString('en-US')}` : '',
				hoaFeeFrequency: details.AssociationFeeFrequency
			}
			sections.push(createDetailSection(finance, 'Finance'));

			setDetailSections(sections);

			// Openhouse section.
            const latitude = details.LMD_MP_Latitude;
            const longitude = details.LMD_MP_Longitude;
			setCoordinates({ latitude: latitude, longitude: longitude });

			// Contact section.
			setContactInformation({
				agentName: details.ListAgentFullName,
				email: details.ListAgentEmail,
				phone: details.ListAgentDirectPhone,
				officePhone: details.ListAgentOfficePhone,
				officeEmail: details.ListAgentOfficeEmail,
				organization: details.LO1_OrganizationName,
			});
        }

        fetchPropDetail();

    }, [id]);


    // Fetch openhouse information of a property.
    useEffect(() => {
        const getOpenhouseDetail = async () => {
        const details = await fetchOpenhouseDetail(id);
		let openhouses = [];

			if (details.length === 0) {
				return;
			}
			else {

				for (let i = 0; i < details.length; i++) {
					const listingId = details[i].ListingId;
					const status = details[i].OpenHouseStatus;
					const type = details[i].OpenHouseType;
					const date = details[i].OpenHouseDate ? new Date(details[i].OpenHouseDate).toLocaleDateString('en-US') : 'N/A'; 
					const startTime = details[i].OpenHouseStartTime ? new Date(details[i].OpenHouseStartTime).toLocaleTimeString('en-US', {timeStyle: 'short'}) : 'N/A';
					const endTime = details[i].OpenHouseEndTime ? new Date(details[i].OpenHouseEndTime).toLocaleTimeString('en-US', {timeStyle: 'short'}) : 'N/A';
					const agentFirstName = details[i].ShowingAgentFirstName ? details[i].ShowingAgentFirstName : '';
					const agentLastName = details[i].ShowingAgentLastName ? details[i].ShowingAgentLastName : '';
					let agentFullName;

					if (!agentFirstName && !agentLastName) {
						agentFullName = 'N/A'; 
					}
					else if (agentFirstName && agentLastName) {
						agentFullName = `${agentFirstName} ${agentLastName}`; 
					}
					else if (agentFirstName) {
						agentFullName = agentFirstName;
					}
					else {
						agentFullName = agentLastName;
					}
					
					openhouses.push(
						<div key={listingId}>
							<p><b>Status:</b> {status}</p>
							<p><b>Type:</b> {type}</p>
							<p><b>Date:</b> {date}</p>
							<p><b>Start Time:</b> {startTime}</p>
							<p><b>End Time:</b> {endTime}</p>
							<p><b>Showing Agent:</b> {agentFullName}</p>
						</div>
					);
				}
			}

			setOpenhouseDetails(<Openhouse details={openhouses}></Openhouse>);
		}

        getOpenhouseDetail();
	}, [id]);


    return (
    <ErrorBoundary fallback={errorBoundaryMessage()}>
        <PropertyImageGallery photos={photoGallery} setContactDisplay={setContactDisplay}/>
        <div id={styles.detail_body}>
			{mainDetailSection}	
			<div id={styles.sub_detail_body}>
				<div>
					{detailSections}
					{openhouseDetails}
					<PropertyMap latitude={coordinates.latitude} longitude={coordinates.longitude} />
				</div>
				<div id={styles.contact_section} style={contactDisplay}>{createContactSection(contactInformation, contactDisplay)}</div>
			</div>
		</div> 
    </ErrorBoundary>);
}

/**
 * Create section to display the main details (price, address, beds, baths, sqft) of a property.
 * @param {object} details - The values of the main details.
 *
 */
function createMainDetailSection(details) {
	return (
		<div id={styles.header}>
			<div id={styles.sub_header_div}>
				<div id={styles.price_div}>
					<h1 className={styles.sub_header}><b>${details.price}</b></h1>
				</div>
				<div id={styles.main_feat_div}>
					<h1 id={styles.main_feat} className={styles.sub_header}><b>Beds:</b> {details.beds} | <b>Baths:</b> {details.baths} | <b>Sqft:</b> {details.sqft}<br></br></h1>
				</div>
			</div>
			<h2 id={styles.address}>{details.address}</h2>
		</div>
	);
}

/**
 * Create the description section of a property.
 * @param {string} description - The paragraph of the description.
 * @return the DetailSection component.
 */
function createDescriptionSection(description) {
	const header = 'Hear More';
	if (description) {
		return <DetailSection key={header} header={header} details={<p>{description}</p>}></DetailSection>	
	}
}

/**
 * Create a section for displaying details of a property.
 * @param {object} details - The values of the details.
 * @param {string} header - The heading that the details fall under.
 * @return the DetailSection component.
 */
function createDetailSection(details, header) {
	const detailList = createDetailList(details, true);
	if (detailList.length > 0) {
		return <DetailSection key={header} header={header} details={detailList}></DetailSection>
	}
}

/**
 * Create the section for displaying the contact information for a property.
 * @param {object} - The values of the contact information.
 * @param {object} - Specifies whether the contact information will be stuck to the screen or not.
 * @return the Contact component.
 */
function createContactSection(details, display) {
	const detailList = createDetailList(details, false);
	return <Contact details={detailList} display={display}></Contact>
}

/**
 * Create a list <div>'s containing the detail of a property using key-value pairs.
 * @param {object} details - The keys and values of the details that will be in the <div>. 
 * @param {boolean} normalizeValue - Specifies whether to normalize the value or not. 
 * @return the list of <div>'s containing the property details.
 */
function createDetailList(details, normalizeValue) {
	const detailList = [];

	Object.entries(details).forEach(([key, value]) => {
		if (value || value === 0) {
			const normalizedKey = normalizeString(key.toString(), 'key');
			if (normalizeValue) {
			detailList.push(<div key={key}><p><b>{normalizedKey}:</b> {normalizeString(value.toString(), 'value')}</p></div>);
			}
			else {
				detailList.push(<div key={key}><p><b>{normalizedKey}:</b> {value}</p></div>);
			}
		}
	});

	return detailList;
}
