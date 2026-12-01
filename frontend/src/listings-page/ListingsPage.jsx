import { useState, useEffect } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { fetchProperties } from '../api/client';
import { PropertyCard } from './components/property-card/PropertyCard';
import { PropertyFilters } from './components/property-filters/PropertyFilters';
import { Pagination } from './components/pagination/Pagination';
import { errorBoundaryMessage } from '../common/errorBoundaryMessage';
import styles from './ListingsPage.module.css';

/**
 * The component for the main property listings page.
 */
export default function ListingsPage() {
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState(null); 
    const [properties, setProperties] = useState([])
    const [totalProperties, setTotalProperties] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [filters, setFilters] = useState({});
    const [currentPage, setCurrentPage] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(0);
    const [showOrderBy, setShowOrderBy] = useState(false);
    const [minPriceFirst, setMinPriceFirst] = useState(false);

    // Convert filters object to string 
    const filtersString = filtersToString(filters);

    // The first number and the last number of the properties in a page. 
    const firstPropertyNum = (itemsPerPage * currentPage) + 1;
    let lastPropertyNum = (currentPage + 1) * itemsPerPage;
    lastPropertyNum = lastPropertyNum > totalProperties ? totalProperties : lastPropertyNum;

    // Handle filters form submission in the PropertyFilters component.
    function handleOnSubmit(e) {
        e.preventDefault();
        setSubmitted(true);
        setFilters({ ...filters, offset: 0});
        setCurrentPage(0);

        if (filters.maxPrice && filters.minPrice) {
            
            // Do not let the maximum price less than the minimum price.
            if (minPriceFirst && parseInt(filters.minPrice) > parseInt(filters.maxPrice)) {
                setFilters({... filters, maxPrice: filters.minPrice});
            }
            // Do not let the minimum price be greater than the maximum price.
            else if (!minPriceFirst && parseInt(filters.maxPrice) < parseInt(filters.minPrice)) {
                setFilters({... filters, minPrice: filters.maxPrice});
            }
        }
    }
    
    // Handle changing filters in the PropertyFilters component.
    function handleFilterChange(e) {

        // Only allow filter changes if the page is not currently loading.
        if (loading) {
            return;
        }

        // Figure out if the minimum price or the maximum price filter was changed first.
        if (e.target.name === 'minPrice') {
            if (filters.maxPrice) {
                setMinPriceFirst(false);
            }
            else {
                setMinPriceFirst(true);
            }
        }
        else if (e.target.name === 'maxPrice') {
            if (filters.minPrice) {
                setMinPriceFirst(true);
            }
            else {
                setMinPriceFirst(false);
            }
        }

        setSubmitted(false);
        setFilters({... filters, [e.target.name]: e.target.value});
    }

    // Handle clearing filters in the PropertyFilters component.
    function handleClearFilters() {

        // Only allow clearing filters if the page is not currently loading.
        if (!loading) {
            setSubmitted(true);
            setFilters({});
            setMinPriceFirst(false);
            setShowOrderBy(false);
            setCurrentPage(0);
        }
    }

    // Handle showing the "Order" filter when the "Sort by" filter changes.
    function handleOnSortByChange(e) {
        // Only allow filter changes if the page is not currently loading.
        if (loading) {
            return;
        }

        if (e.target.value === '') {
            delete filters?.orderBy;
            handleFilterChange(e);
            setShowOrderBy(false);
        }
        else {
            handleFilterChange(e);
            setShowOrderBy(true);
        }
    }

    // Handle moving to the previous page.
    function handlePrevClick() {
        const prevPage = currentPage - 1;

        // Only move to the previous page if applicable.
        if (currentPage > 0) {
            setSubmitted(true);
            setCurrentPage(prevPage);
            setFilters({... filters, offset: (prevPage * itemsPerPage)})
        }
    }

    // Handle moving to the next page.
    function handleNextClick() {
        const nextPage = currentPage + 1;

        // Only move to the next page if applicable.
        if (lastPropertyNum + 1 < totalProperties) {
            setSubmitted(true);
            setCurrentPage(nextPage);
            setFilters({... filters, offset: (nextPage * itemsPerPage)})
       }
    }

    // Handle moving to a specific page number.
    function handlePageClick(e) {
        // Only move to the specified page if the user is not currently on it.
        if (parseInt(e.target.value) !== currentPage + 1) {
            setSubmitted(true);

            const page = e.target.value - 1;
            setCurrentPage(page);

            setFilters({... filters, offset: (page * itemsPerPage)});
        }
    }

    // Fetch default properties when first loading the page.
    useEffect(() => {
        const fetchDefaultProperties = async () => {
            try {
                const response = await fetchProperties(filtersString);
                const { updatedProperties, propertyData } = createPropertyCards(response);
                setProperties(updatedProperties);
                setTotalProperties(propertyData.total);
                setItemsPerPage(updatedProperties.length); // Default items per page on the first load of the page.
            }
            catch (error) {
                setErrorMessage(error.message);
            }
            finally {
                setLoading(false);
            }
        }

        fetchDefaultProperties();

    }, []);

    // Fetch filtered properties when users submit a request.
    useEffect(() => {
        const fetchFilteredProperties = async () => {
            try {
                if (submitted) {
                    setLoading(true);
                    const response = await fetchProperties(filtersString);
                    const { updatedProperties, propertyData } = createPropertyCards(response);
                    setProperties(updatedProperties);
                    setTotalProperties(propertyData.total);

                    // Use the limit added in the filters for specifying items per page.
                    // Otherwise, use the default items per page that was set on the first load of the page.
                    if (filters?.limit) {
                        setItemsPerPage(filters.limit);
                    }
                }
            }
            catch (error) {
                setErrorMessage(error.message);
            }
            finally {
                setSubmitted(false);
                setLoading(false); 
            }
        }

        fetchFilteredProperties(); 

    }, [submitted]);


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
                    <PropertyFilters onSubmit={handleOnSubmit} onFilterChange={handleFilterChange} onClearFilters={handleClearFilters} filters={filters} onSortByChange={handleOnSortByChange} showOrderBy={showOrderBy} />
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
                    <PropertyFilters onSubmit={handleOnSubmit} onFilterChange={handleFilterChange} onClearFilters={handleClearFilters} filters={filters} onSortByChange={handleOnSortByChange} showOrderBy={showOrderBy} />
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
                <PropertyFilters onSubmit={handleOnSubmit} onFilterChange={handleFilterChange} onClearFilters={handleClearFilters} filters={filters} onSortByChange={handleOnSortByChange} showOrderBy={showOrderBy} />
                <div id={styles.showing}>Showing {firstPropertyNum}-{lastPropertyNum} out of {totalProperties} properties</div>
                <div className={styles.property_grid}>{properties}</div>
                <Pagination onPrevClick={handlePrevClick} onNextClick={handleNextClick} onPageClick={handlePageClick} currentPage={currentPage} itemsPerPage={itemsPerPage} firstPropertyNum={firstPropertyNum} lastPropertyNum={lastPropertyNum} totalProperties={totalProperties} /> 
            </div>
        </ErrorBoundary>
    );    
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
        const beds = result.L_Keyword2? parseInt(result.L_Keyword2) : 'N/A';
        const baths = result.LM_Dec_3 ? parseInt(result.LM_Dec_3) : 'N/A';
        const sqft = result.LM_Int2_3 ? parseInt(result.LM_Int2_3) : 'N/A';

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
 * @param {object} filters - Keys representing the names of the filters and their values. 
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