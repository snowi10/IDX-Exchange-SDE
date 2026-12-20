/**
 * Normalize a string that is in camel case form.
 * @param {string} string - The string that is in camel case form.
 * @param {string} type - Either 'key' or 'value' in which 'key' is in this camelCase form and 'value' is in this CamelCase form.
 * @return the normalized string.
 */
export function normalizeString(string, type) {

	// Add spaces between words.
	let normalizedString = string.replace(/([a-z])([A-Z])/g, '$1 $2'); 
	normalizedString = normalizedString.replace(/([a-z])([0-9])/g, '$1 $2'); 
	normalizedString = normalizedString.replace(/([0-9])([A-Z])/g, '$1 $2'); 

	// Add spaces after commas.
	normalizedString = normalizedString.replace(/([A-Z])(,)([a-z])/g, '$1$2 $3'); 
	normalizedString = normalizedString.replace(/([a-z])(,)([A-Z])/g, '$1$2 $3'); 
	normalizedString = normalizedString.replace(/([A-Z])(,)([A-Z])/g, '$1$2 $3'); 
	normalizedString = normalizedString.replace(/([a-z])(,)([a-z])/g, '$1$2 $3'); 
	normalizedString = normalizedString.replace(/([0-9])(,)([a-z])/g, '$1$2 $3'); 
	normalizedString = normalizedString.replace(/([0-9])(,)([A-Z])/g, '$1$2 $3'); 
	normalizedString = normalizedString.replace(/([A-Z])(,)([0-9])/g, '$1$2 $3'); 
	normalizedString = normalizedString.replace(/([a-z])(,)([0-9])/g, '$1$2 $3'); 
	if (type === 'key') {
		// Capitalize first word and uncapitalize all other words.
		normalizedString = String(normalizedString).charAt(0).toUpperCase() + String(normalizedString).slice(1).toLowerCase(); 
	}

	return normalizedString;
}
