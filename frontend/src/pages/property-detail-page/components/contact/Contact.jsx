import styles from './Contact.module.css';

/**
 * The component to display the contact information for a property.
 * @param {array} details - The values of the contact information. 
 * @param {object} display - To specify whether the contact information will be stuck to the screen or not. 
 */
export function Contact({ details, display }) {
	return (
		<div id={styles.contact}>
			<div id={styles.contact_info} style={display}>
				<h1><b>Contact Agent</b></h1>
				{details}
			</div>
		</div>
	);
}
