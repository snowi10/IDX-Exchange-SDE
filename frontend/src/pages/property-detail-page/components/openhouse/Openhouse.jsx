import { useState, useRef } from 'react';
import styles from './Openhouse.module.css';

/**
 * The component to display openhouse information of a property. 
 * @param {object} details - The values of the openhouse details of a property.
 */
export function Openhouse({ details }) {
    const [openhouseShowMore, setOpenhouseShowMore] = useState(false);
	const openhouseText = useRef(null);

    let openhouseShowText = openhouseShowMore ? 'Show less' : 'Show more';
    let openhouseDetailStyle = openhouseShowMore ? { maxHeight: '100%' } : { maxHeight: '100px' };

	console.log(openhouseDetailStyle);
    
    // Handle clicking on the 'Show more' button.
    function handleOnShowClick() {
        if (openhouseShowMore) {
            setOpenhouseShowMore(false);
        }
        else {
            setOpenhouseShowMore(true); 
        }
    }


    return (
        <div>
            <h1><b>Openhouse</b></h1>
            <hr></hr>
			<div id={styles.openhouse_detail} style={openhouseDetailStyle} ref={openhouseText}>
				{details}</div>
            <button className={styles.show_more} type='button' onClick={() => handleOnShowClick()}>{openhouseShowText}</button>
        </div>
       );
}
