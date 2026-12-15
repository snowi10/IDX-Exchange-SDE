import { useState, useRef } from 'react';
import styles from '../../PropertyDetailPage.module.css';

/**
 * The component to display openhouse information of a property. 
 * @param {object} details - The values of the openhouse details of a property.
 */
export function Openhouse({ details }) {
    const [openhouseShowMore, setOpenhouseShowMore] = useState(false);
    const openhouseText = useRef(null);
    let agentName;

    let openhouseShowText = openhouseShowMore ? 'Show less' : 'Show more';
    let openhouseEllipsis = openhouseShowMore ? { display: 'none' } : { display: 'inline' };
    let openhouseDetailStyle = openhouseShowMore ? { maxHeight: '100%' } : { maxHeight: '120px' };
    
    // Handle clicking on the 'Show more' button.
    function handleOnShowClick() {
        if (openhouseShowMore) {
            setOpenhouseShowMore(false);
        }
        else {
            setOpenhouseShowMore(true); 
        }
    }

    // Return no openhouse information if it does not exist.
    if (!details.isInfo) {
        return;
    }
    
    // Handle empty showing agent names. 
    if (details.agentFirstName === 'N/A' || details.agentLastName === 'N/A') {
        agentName = 'N/A';
    }
    else {
        agentName = `${details.agentFirstName} ${details.agentLastName}`;
    }

    return (
        <>
            <h1><b>Openhouse</b></h1>
            <hr></hr>
            <div id={styles.openhouse_detail} ref={openhouseText} style={openhouseDetailStyle}>
                <h3><b>Status:</b> {details.status}</h3>
                <h3><b>Type:</b> {details.type}</h3>
                <h3><b>Date:</b> {details.date}</h3>
                <h3><b>Start Time:</b> {details.startTime}</h3>
                <h3><b>End Time:</b> {details.endTime}</h3>
                <h3><b>Showing Agent:</b> {agentName}</h3>
				<br></br>
            </div>
            <p style={openhouseEllipsis}>... </p>
            <button className={styles.show_more} type='button' onClick={() => handleOnShowClick()}>{openhouseShowText}</button>
        </>
       );
}
