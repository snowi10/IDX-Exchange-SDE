import './PropertyMap.module.css';
 
/** 
 * The component for displaying the property on Google Maps.  
 * @param {number} latitude - The latitude of the property.
 * @param {number} longitude - The longitude of the property.
 */ 
export function PropertyMap({ latitude, longitude }) {
    return (
    <div> 
		<h1><b>Location</b></h1>
		<hr></hr>
        <iframe src={`https://www.google.com/maps/embed/v1/place?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}&q=${latitude},${longitude}`}></iframe>
    </div>);
}
