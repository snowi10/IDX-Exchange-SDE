import { useState, useEffect, useRef } from 'react';
import styles from './DetailSection.module.css';

export function DetailSection({ header, details }) {
    const [sectionIsOverflowing, setSectionIsOverflowing] = useState(false);
    const [showMore, setShowMore] = useState(false);
    const sectionText = useRef(null);

    let showText = '';
    let display = {};
    let ellipsisDisplay;
    let showMoreDisplay = {};

    // Add 'Show more' button for long sections.
    if (sectionIsOverflowing) {
		switch (showMore) {
			case true:
				showText = 'Show less';
				display = {maxHeight: '100%'};
				ellipsisDisplay = {display: 'none'};
			break;

			case false:
				showText = 'Show more';
				display = {};
				ellipsisDisplay = {display: 'inline'};
			break;
		}
    }
    else {
        ellipsisDisplay = {display: 'none'};
        showMoreDisplay = {display: 'none'};
    }

	// Handle showing more of the details.
    function handleOnShowClick() {
		showMore ? setShowMore(false) : setShowMore(true);
    }

    // Determine if section is long.
    useEffect(() => {
        function checkIsOverflowing() {
            if ((sectionText.current).clientHeight < 
				(sectionText.current).scrollHeight) {
                setSectionIsOverflowing(true);
            }
            else {
                setSectionIsOverflowing(false);
            }
        }

        // Adjust 'Show more' button when resizing or reloading window.
        window.addEventListener('resize', checkIsOverflowing);
		window.addEventListener('load', checkIsOverflowing);
        checkIsOverflowing();

		return () => {
			window.removeEventListener('resize', checkIsOverflowing);
			window.removeEventListener('load', checkIsOverflowing);
		}

    }, [details]);

	// Do not create a section if details are empty.
	if (!details) {
		return;
	}

	return (
		<>
		<h1 id={styles.section_header}><b>{header}</b></h1>
		<div id={styles.card}>
			<div id={styles.details} style={display} ref={sectionText}>{details}</div>
				<p style={ellipsisDisplay}>... </p>
				<button id={styles.show_more} type="button" style={showMoreDisplay} onClick={() => handleOnShowClick()}>{showText}</button>
		</div>
	</>)
}  
