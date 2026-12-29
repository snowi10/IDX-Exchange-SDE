import { useState, useEffect } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { fetchProperties } from '../../api/client';
import { PropertyCard } from './components/property-card/PropertyCard';
import { PropertyFilters } from './components/property-filters/PropertyFilters';
import { Pagination } from './components/pagination/Pagination';
import { errorBoundaryMessage } from '../../utils/errorBoundaryMessage';
import styles from './ListingsPage.module.css';

/**
 * The component for the main property listings page.
 */
export default function ListingsPage() {
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState(null); 

    const [properties, setProperties] = useState([])
    const [totalProperties, setTotalProperties] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(0);
    const [currentPage, setCurrentPage] = useState(0);

    const [filters, setFilters] = useState({});
    const [showOrderBy, setShowOrderBy] = useState(false);
    const [minPriceFirst, setMinPriceFirst] = useState(false);

    // The first number and the last number of the properties in a page. 
    const firstPropertyNum = (itemsPerPage * currentPage) + 1;
    let lastPropertyNum = (currentPage + 1) * itemsPerPage;
    lastPropertyNum = lastPropertyNum > totalProperties ? totalProperties : lastPropertyNum;

    // Handle filters form submission in the PropertyFilters component.
    function handleSubmit(e) {
        e.preventDefault();
        let currentFilters = { ...filters, offset: 0 };

        if (filters.maxPrice && filters.minPrice) {

            // Do not let the maximum price less than the minimum price.
            if (minPriceFirst && parseInt(filters.minPrice) > parseInt(filters.maxPrice)) {
                currentFilters = { ...currentFilters, maxPrice: filters.minPrice };
            }
            // Do not let the minimum price be greater than the maximum price.
            else if (!minPriceFirst && parseInt(filters.maxPrice) < parseInt(filters.minPrice)) {
                currentFilters = { ...currentFilters, minPrice: filters.maxPrice };
            }
        }
		
		saveState('filters', currentFilters, setFilters, 'object');
		saveState('currentPage', 0, setCurrentPage, 'object');

		getProperties(currentFilters, setFilters, setProperties, setTotalProperties, setItemsPerPage, setErrorMessage, setLoading);
    }
    
    // Handle changing filters in the PropertyFilters component.
    function handleFilterChange(e) {
		let currentFilters = { ...filters, [e.target.name]: e.target.value }

        // Only allow filter changes if the page is not currently loading.
        if (loading) {
            return;
        }

        // Figure out if the minimum price or the maximum price filter was changed first.
        switch(e.target.name) {
            case 'minPrice': 
                if (filters.maxPrice) {
                    setMinPriceFirst(false);
                }
                else {
                    setMinPriceFirst(true);
                }
            break;

            case 'maxPrice':
                if (filters.minPrice) {
                    setMinPriceFirst(true);
                }
                else {
                    setMinPriceFirst(false);
                }
            break;
        }

		saveState('filters', currentFilters, setFilters, 'object');
    }

    // Handle clearing filters in the PropertyFilters component.
    function handleClearFilters() {

        // Only allow clearing filters if the page is not currently loading.
        if (!loading) {
            setMinPriceFirst(false);
            setShowOrderBy(false);
            setCurrentPage(0);
            setFilters({});
            sessionStorage.clear();

			getProperties({}, setFilters, setProperties, setTotalProperties, 
				setItemsPerPage, setErrorMessage, setLoading);
        }
    }

    // Handle showing the 'Order' filter when the 'Sort by' filter changes.
    function handleSortByChange(e) {

        // Only allow filter changes if the page is not currently loading.
        if (loading) {
            return;
        }

        if (e.target.value === '') {
            delete filters?.orderBy;
            handleFilterChange(e);
			saveState('showOrderBy', false, setShowOrderBy, 'boolean');
        }
        else {
            handleFilterChange(e);
			saveState('showOrderBy', true, setShowOrderBy, 'boolean');
        }
    }

    // Handle moving to the previous page.
    function handlePrevClick() {
        const prevPage = currentPage - 1;
        const currentFilters = { ...filters, offset: (prevPage * itemsPerPage) };

        // Only move to the previous page if applicable.
        if (currentPage > 0) {
			saveState('currentPage', prevPage, setCurrentPage, 'number');
			saveState('filters', currentFilters, setFilters, 'object');

			getProperties(currentFilters, setFilters, setProperties, setTotalProperties, setItemsPerPage, setErrorMessage, setLoading);
        }
    }

    // Handle moving to the next page.
    function handleNextClick() {
        const nextPage = currentPage + 1;
        const currentFilters = { ...filters, offset: (nextPage * itemsPerPage) };

        // Only move to the next page if applicable.
        if (lastPropertyNum < totalProperties) {
			saveState('currentPage', nextPage, setCurrentPage, 'number');
			saveState('filters', currentFilters, setFilters, 'object');

			getProperties(currentFilters, setFilters,  setProperties, setTotalProperties, setItemsPerPage, setErrorMessage, setLoading);
       }
    }

    // Handle moving to a specific page number.
    function handlePageClick(e) {
        const page = e.target.value - 1;
        const currentFilters = { ...filters, offset: (page * itemsPerPage) };

        // Only move to the specified page if the user is not currently on it.
        if (parseInt(e.target.value) !== currentPage + 1) {
			saveState('currentPage', page, setCurrentPage, 'number');
			saveState('filters', currentFilters, setFilters, 'object');

			getProperties(currentFilters, setFilters, setProperties, setTotalProperties, setItemsPerPage, setErrorMessage, setLoading);
        }
    }

    // Fetch properties when first loading the page.
    useEffect(() => {

		// Fetch properties from previous session. 
		if (sessionStorage.filters) {
			getPreviousProperties(setLoading, setProperties, setFilters, setTotalProperties, setCurrentPage, setItemsPerPage, setShowOrderBy);
		}	
		// Fetch default properties.
		else {
			getProperties({}, setFilters, setProperties, setTotalProperties, setItemsPerPage, 
				setErrorMessage, setLoading);
		}

    }, []);

    // TODO: Create better UI for error message.
    // UI for error messages.
    if (errorMessage) {
        return (
            <div id={styles.properties_body}>
                <div>{errorMessage}</div>
            </div>
        );
    }

    // TODO: Create better UI for loading screen.
    // UI for API call that is still loading. 
    if (loading) {
        return (
            <ErrorBoundary fallback={errorBoundaryMessage()}>
                <div id={styles.properties_body}>
                    <PropertyFilters onSubmit={handleSubmit} onFilterChange={handleFilterChange} onClearFilters={handleClearFilters} filters={filters} onSortByChange={handleSortByChange} showOrderBy={showOrderBy} />
                    <div>Loading...</div>
                </div>
            </ErrorBoundary>
        );
    }

    // UI for no properties found.
    if (totalProperties === 0) {
        return (
            <ErrorBoundary fallback={errorBoundaryMessage()}>
                <div id={styles.properties_body}>
                    <PropertyFilters onSubmit={handleSubmit} onFilterChange={handleFilterChange} onClearFilters={handleClearFilters} filters={filters} onSortByChange={handleSortByChange} showOrderBy={showOrderBy} />
                    <div id={styles.showing}>Showing {totalProperties} out of {totalProperties} properties</div>
                    <div>No properties found.</div>
                </div>
            </ErrorBoundary>
        );
    }
    
    // UI for properties list.
    return (
        <ErrorBoundary fallback={errorBoundaryMessage()}>
            <div id={styles.properties_body}>
                <PropertyFilters onSubmit={handleSubmit} onFilterChange={handleFilterChange} onClearFilters={handleClearFilters} filters={filters} onSortByChange={handleSortByChange} showOrderBy={showOrderBy} />
                <div id={styles.showing}>Showing {firstPropertyNum}-{lastPropertyNum} out of {totalProperties} properties</div>
                <div className={styles.property_grid}>{properties}</div>
                <Pagination onPrevClick={handlePrevClick} onNextClick={handleNextClick} onPageClick={handlePageClick} currentPage={currentPage} itemsPerPage={itemsPerPage} firstPropertyNum={firstPropertyNum} lastPropertyNum={lastPropertyNum} totalProperties={totalProperties} /> 
            </div>
        </ErrorBoundary>
    );    
}

/**
 * Fetch list of properties to display.
 * @param {object} filters - The values of the filters to apply when fetching the properties. 
 * @param {function}  setProperties - To set the list of properties. 
 * @param {function}  setFilters - To set the filters of the property list.
 * @param {function}  setTotalProperties - To set the total number of properties received. 
 * @param {function}  setItemsPerPage - To set the number of properties to display per page.
 * @param {function}  setErrorMessage - To set the error message if an error occurs.
 * @param {function}  setLoading - To set the loading state before and after fetching the properties.
 **/
async function getProperties(filters, setFilters, setProperties, setTotalProperties, setItemsPerPage, setErrorMessage, setLoading) {
    try {
		setLoading(true);

		// Fetch properties.
		const filtersString = filtersToString(filters);
		const response = await fetchProperties(filtersString);
		const { updatedProperties, propertyData } = createPropertyCards(response);

		setProperties(updatedProperties);
		saveState('propertyData', response, () => {}, 'object');
		saveState('totalProperties', propertyData.total, setTotalProperties, 'object');

		// Use the limit added in the filters object for specifying items per page.
		// Otherwise, set the limit as the number of properties received and set items per page.
		if (filters?.limit) {
			saveState('itemsPerPage', filters.limit, setItemsPerPage, 'number');
		}
		else {
			setFilters({ ...filters, limit: updatedProperties.length })
			saveState('itemsPerPage', updatedProperties.length, setItemsPerPage, 'number');
		}
    }
    catch (error) {
		setErrorMessage(error.message);
    }
    finally {
		setLoading(false); 
    }
}

/**
 * Get the properties from the previous session.
 * @param {function} setLoading - To set the loading state to 'false' when getting the properties. 
 * @param {function} setProperties - To set the properties from the previous session. 
 * @param {function} setFilters - To set the filters from the previous session. 
 * @param {function} setTotalProperties - To set the total properties from the previous session. 
 * @param {function} setCurrentPage - To set the current page from the previous session. 
 * @param {function} setItemsPerPage - To set the items per page from the previous session. 
 * @param {function} setShowOrderBy - To set the 'Order' filter from the previous session. 
 **/
function getPreviousProperties(setLoading, setProperties, setFilters, setTotalProperties, setCurrentPage, setItemsPerPage, setShowOrderBy) {
	setLoading(false);

	const { updatedProperties } = 
		createPropertyCards(JSON.parse(sessionStorage.getItem('propertyData')));

	setProperties(updatedProperties);
	setFilters(JSON.parse(sessionStorage.getItem('filters')));
	setTotalProperties(parseInt(sessionStorage.getItem('totalProperties')));
	setCurrentPage(parseInt(sessionStorage.getItem('currentPage')));
	setItemsPerPage(parseInt(sessionStorage.getItem('itemsPerPage')));
	setShowOrderBy(sessionStorage.getItem('showOrderBy') === 'true' ? true : false);
}

/**
 * Create PropertyCard components for each property in the JSON response.
 * @param {json} propertyData - The JSON response of the list of properties. 
 * @return a list of PropertyCard components and the JSON of property data.
 */
function createPropertyCards(propertyData) {
    let updatedProperties = [];

    // Create PropertyCard components for each property.
    for (let i = 0; i < propertyData.results.length; i++) {
        const result = propertyData.results[i];
        const id = result.L_ListingID;
        const photos = result.L_Photos ? JSON.parse(result.L_Photos) : 'Photo Unavailable';
        const price = result.L_SystemPrice ? parseInt(result.L_SystemPrice).toLocaleString('en-US') : 'N/A';
        const address = result.L_Address;
        const city = result.L_City;
        const zip = result.L_Zip;
        const state = result.L_State;
        const beds = result.L_Keyword2 || parseInt(result.L_Keyword2) === 0 ? parseInt(result.L_Keyword2) : 'N/A';
        const baths = result.LM_Dec_3 || parseInt(result.LM_Dec_3) === 0 ? parseInt(result.LM_Dec_3) : 'N/A';
        const sqft = result.LM_Int2_3 || parseInt(result.LM_Int2_3) === 0 ? parseInt(result.LM_Int2_3) : 'N/A';

        updatedProperties.push(<PropertyCard 
            key={id}
            id={id}
            photos={photos} 
            price={price} 
            address={address} 
            city={city}
            zip={zip} 
            state={state} 
            beds={beds} 
            baths={baths} 
            sqft={sqft} />)
    }

    return { updatedProperties, propertyData };
}

/**
 * Convert the object of filters into an HTTP parameters request.
 * @param {object} filters - The values of the filters. 
 * @returns the HTTP parameters request in a string.
 */
function filtersToString(filters) {
    let filtersString = '';
    Object.keys(filters).forEach(key => {
        if (filters[key]) {
            filtersString += `&${key}=${filters[key]}`
        }
    });

    return filtersString;
}

/**
 * Save states when refreshing page.
 * @param {string} keyname - The name to use as the key when saving the value in the session storage.
 * @param {any} value - The value to set the state and to save in the session storage.
 * @param {function} setState - To set the state with the value.
 * @param {string} valueType - The type of the value. Must be either 'object', 'number', or 'boolean'. 
 */
function saveState(keyname, value, setState, valueType) {
	let stringValue;

	switch (valueType) {
		case 'object':
			stringValue = JSON.stringify(value);
		break;

		case 'number':
		case 'boolean':
			stringValue = value.toString();
		break;

		default:
			throw new Error('Invalid value type to save in sessions storage');
	}

	setState(value);
	sessionStorage.setItem(keyname, stringValue);
}
