/**
 * Return 'yes' or 'no' depending on whether the value is truthy or falsy.
 * @param {number} value - The value to check for truthy or falsy.
 * @return 'Yes' for a truthy value or 'No' for a falsy value.
 */
export function yesOrNo(value) {
	value = parseInt(value);

	if (isNaN(value)) {
		return;
	}
	if (value) {
		return 'Yes';
	}	
	if (!value) {
		return 'No';
	}
}
