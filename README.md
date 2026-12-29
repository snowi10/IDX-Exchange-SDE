# IDX-Exchange-SDE
A real estate marketplace website for an internship project at IDX Exchange.
## Tech Stack
- MySQL version 26.7.0
- Docker version 29.10.1
- Express.js version 5.2.1
- React.js version 19.3.1
- React Router version 8.5.0
## Setup
1. Download the source code.
2. Install dependencies specified in both package.json files from the backend directory and the frontend directory.

    Example installation through the terminal:
    ```
    npm install react
    ```
3. Create a .env file in the backend directory and set these environment variables:
    - HOST
    - MYSQL_USERNAME
    - MYSQL_ROOT_PASSWORD
    - MYSQL_DATABASE
    - DATABASE_PORT
    - BACKEND_PORT
    - FRONTEND_PORT 
    - DATABASE_URL
    - FRONTEND_URL
   
    Example backend .env file:
    ```
    HOST=myhost
    MYSQL_USERNAME=myusername
    MYSQL_ROOT_PASSWORD=mypassword
    MYSQL_DATABASE=mydatabase
    DATABASE_PORT=1234
    BACKEND_PORT=5678
    FRONTEND_PORT=9012
    DATABASE_URL=https:/${HOST}:${DATABASE_PORT}
    FRONTEND_URL=https://${HOST}:${FRONTEND_PORT}
    ```
4. Create a .env file in the frontend directory and set these environment variables: 
    - FRONTEND_PORT
    - VITE_BACKEND_URL
    - VITE_GOOGLE_MAPS_API_KEY

    Example frontend .env file:
    ```
    FRONTEND_PORT=9012
    VITE_BACKEND_URL=https://myhost:5678
    VITE_GOOGLE_MAPS_API_KEY=my_google_maps_api_key
    ```
5. Ensure that your database is running.

    Example starting a database in a docker container through the terminal:
    ```
    docker start my_database_container
    ```
6. Move into the backend directory and run the server in development mode.

    Example running the backend development server through the terminal:
    ```
    npm run dev
    ```
7. Move into the frontend directory and run the server in development mode.

    Example running the frontend development server through the terminal:
    ```
    npm run dev
    ```
8. Navigate to the frontend server through a web browser using the frontend URL.

    Example frontend URL:
    ```
    https://myhost:9012
    ```
## API Endpoints
```
/api/properties?{params}
```
Returns a list of properties with the following optional parameters:
- limit (number)
- offset (number)
- city (string)
- zip (number)
- beds (number)
- baths (number)
- minPrice (number)
- maxPrice (number)

Example:
    ```
    /api/properties?limit=20&offset=10&city=Irvine&beds=2&baths=1&maxPrice=1000000
    ```
<hr></hr>

```
/api/properties/:id
```

Returns a property with the specified ID (number).

Example:
    ```
    /api/properties/123456789
    ```
<hr></hr>

```
/api/properties/:id/openhouse
```
Returns the openhouse details of a property with the specified ID (number).

Example:
    ```
    /api/properties/123456789/openhouse
    ```
## Current Features
- Filter by city, zip code, beds, baths, max price, and/or min price.
- Sort by price, date listed, square feet, or beds with order by low-to-high or high-to-low.
- Pagination for moving to the next and previous list of properties.
- Navigation to property detail page.
- Lightbox to show property photos.
- Google maps embedded API to show location of property.
## Database Summary 
### rets_property
<details>
    <summary>Click to see all columns for this table</summary>

```
`id` int(11) NOT NULL COMMENT 'ID',
`L_ListingID` varchar(255) DEFAULT NULL COMMENT 'SystemID',
`L_DisplayId` varchar(255) DEFAULT NULL COMMENT 'MLS #',
`L_Address` varchar(100) DEFAULT NULL COMMENT 'Address',
`L_Zip` varchar(20) DEFAULT NULL COMMENT 'Zip',
`LM_char10_70` varchar(50) DEFAULT NULL COMMENT 'Subdivision',
`L_AddressStreet` varchar(50) DEFAULT NULL COMMENT 'Address Street',
`L_City` varchar(50) DEFAULT NULL COMMENT 'City',
`L_State` varchar(50) DEFAULT NULL COMMENT 'State',
`L_Class` varchar(50) DEFAULT NULL COMMENT 'Class',
`L_Type_` varchar(50) DEFAULT NULL COMMENT 'Type',
`L_Keyword2` int(10) DEFAULT NULL COMMENT '# Beds',
`LM_Dec_3` decimal(4,1) DEFAULT NULL COMMENT '# Baths',
`L_Keyword1` varchar(50) DEFAULT NULL COMMENT 'Land Size',
`L_Keyword5` int(10) DEFAULT NULL COMMENT 'Garage Capacity',
`L_Keyword7` varchar(50) DEFAULT NULL COMMENT 'Level',
`L_SystemPrice` int(10) DEFAULT NULL COMMENT 'Search Price',
`LM_Int2_3` int(10) DEFAULT NULL COMMENT 'Apx Fin SQFT',
`ModificationTimestamp` datetime DEFAULT NULL,
`ListingContractDate` date DEFAULT NULL COMMENT 'ListingContractDate',
`LMD_MP_Latitude` decimal(18,15) DEFAULT NULL COMMENT 'Geo Latitude',
`LMD_MP_Longitude` decimal(19,15) DEFAULT NULL COMMENT 'Geo Longitude',
`LA1_UserFirstName` varchar(50) DEFAULT NULL COMMENT 'LA1Agent First Name',
`LA1_UserLastName` varchar(50) DEFAULT NULL COMMENT 'LA1Agent Last Name',
`L_Status` varchar(50) DEFAULT NULL COMMENT 'Status',
`LO1_OrganizationName` varchar(100) DEFAULT NULL COMMENT 'LO1Office Name',
`L_Remarks` mediumtext DEFAULT NULL COMMENT 'L_Remarks',
`L_Photos` longtext DEFAULT NULL COMMENT 'L_Photos',
`PhotoTime` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
`PhotoCount` int(10) DEFAULT NULL,
`Flooring` varchar(100) DEFAULT NULL,
`ViewYN` varchar(50) DEFAULT NULL,
`PoolPrivateYN` varchar(50) DEFAULT NULL,
`DaysOnMarket` int(10) DEFAULT NULL,
`AssociationFeeFrequency` varchar(50) DEFAULT NULL,
`AttachedGarageYN` varchar(50) DEFAULT NULL,
`SubdivisionName` varchar(100) DEFAULT NULL,
`YearBuilt` int(10) DEFAULT NULL,
`FireplaceYN` varchar(50) DEFAULT NULL,
`MainLevelBedrooms` int(10) DEFAULT NULL,
`NewConstructionYN` varchar(50) DEFAULT NULL,
`HighSchoolDistrict` varchar(100) DEFAULT NULL,
`AssociationFee` int(10) DEFAULT NULL,
`Fencing` varchar(100) DEFAULT NULL,
`up_date` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
`active_check` timestamp NOT NULL DEFAULT '0000-00-00 00:00:00',
`latlonfill` int(11) DEFAULT 0,
`LivingAreaUnits` varchar(16) DEFAULT NULL,
`LivingAreaSource` varchar(64) DEFAULT NULL,
`LotSizeUnits` varchar(32) DEFAULT NULL,
`ElevationUnits` varchar(16) DEFAULT NULL,
`HumanModifiedYN` tinyint(1) DEFAULT NULL,
`AdditionalParcelsYN` tinyint(1) DEFAULT NULL,
`SeniorCommunityYN` tinyint(1) DEFAULT NULL,
`HeatingYN` tinyint(1) DEFAULT NULL,
`Appliances` text DEFAULT NULL,
`AssociationYN` tinyint(1) DEFAULT NULL,
`LandLeaseYN` tinyint(1) DEFAULT NULL,
`DaysOnMarketReplicationIncreasingYN` tinyint(1) DEFAULT NULL,
`CoolingYN` tinyint(1) DEFAULT NULL,
`GarageYN` tinyint(1) DEFAULT NULL,
`PropertyAttachedYN` tinyint(1) DEFAULT NULL,
`SpaYN` tinyint(1) DEFAULT NULL,
`DaysOnMarketReplication` int(11) DEFAULT NULL,
`CumulativeDaysOnMarket` int(11) DEFAULT NULL,
`BathroomsHalf` int(11) DEFAULT NULL,
`NumberOfUnitsTotal` int(11) DEFAULT NULL,
`OpenParkingSpaces` int(11) DEFAULT NULL,
`StoriesTotal` int(11) DEFAULT NULL,
`EntryLevel` int(11) DEFAULT NULL,
`PreviousListPrice` decimal(12,0) DEFAULT NULL,
`LotSizeAcres` decimal(10,4) DEFAULT NULL,
`LotSizeSquareFeet` decimal(14,2) DEFAULT NULL,
`LotSizeArea` decimal(14,2) DEFAULT NULL,
`StatusChangeTimestamp` datetime DEFAULT NULL,
`MajorChangeTimestamp` datetime DEFAULT NULL,
`PriceChangeTimestamp` datetime DEFAULT NULL,
`OriginalEntryTimestamp` datetime DEFAULT NULL,
`OnMarketDate` date DEFAULT NULL,
`BackOnMarketDate` date DEFAULT NULL,
`DaysOnMarketReplicationDate` date DEFAULT NULL,
`ListAgentOfficePhone` varchar(32) DEFAULT NULL,
`ListOfficeEmail` varchar(191) DEFAULT NULL,
`ListAgentEmail` varchar(191) DEFAULT NULL,
`ListAgentDirectPhone` varchar(32) DEFAULT NULL,
`ListAgentAOR` varchar(64) DEFAULT NULL,
`ListAgentFullName` varchar(128) DEFAULT NULL,
`CoListAgentFullName` varchar(128) DEFAULT NULL,
`ListAgentKey` varchar(64) DEFAULT NULL,
`ParcelNumber` varchar(64) DEFAULT NULL,
`UniversalParcelId` varchar(64) DEFAULT NULL,
`TaxLot` varchar(64) DEFAULT NULL,
`CountyOrParish` varchar(128) DEFAULT NULL,
`PostalCity` varchar(128) DEFAULT NULL,
`CountrySubdivision` varchar(64) DEFAULT NULL,
`AssociationName` varchar(128) DEFAULT NULL,
`AssociationFee2Frequency` varchar(32) DEFAULT NULL,
`AssociationAmenities` text DEFAULT NULL,
`CommonInterest` varchar(64) DEFAULT NULL,
`CommonWalls` varchar(64) DEFAULT NULL,
`PropertySubTypeAdditional` varchar(128) DEFAULT NULL,
`StandardStatus` varchar(32) DEFAULT NULL,
`PreviousStandardStatus` varchar(32) DEFAULT NULL,
`StructureType` varchar(64) DEFAULT NULL,
`PropertyCondition` varchar(64) DEFAULT NULL,
`ArchitecturalStyle` varchar(128) DEFAULT NULL,
`Cooling` varchar(128) DEFAULT NULL,
`Heating` varchar(128) DEFAULT NULL,
`WaterSource` varchar(128) DEFAULT NULL,
`Roof` varchar(64) DEFAULT NULL,
`View` varchar(128) DEFAULT NULL,
`FireplaceFeatures` text DEFAULT NULL,
`SpecialListingConditions` text DEFAULT NULL,
`InteriorFeatures` text DEFAULT NULL,
`PatioAndPorchFeatures` text DEFAULT NULL,
`PoolFeatures` text DEFAULT NULL,
`CommunityFeatures` text DEFAULT NULL,
`SecurityFeatures` text DEFAULT NULL,
`SpaFeatures` text DEFAULT NULL,
`LotFeatures` text DEFAULT NULL,
`ListingTerms` text DEFAULT NULL,
`Disclosures` text DEFAULT NULL,
`EntryLocation` varchar(128) DEFAULT NULL,
`OccupantType` varchar(64) DEFAULT NULL,
`RoomType` text DEFAULT NULL,
`PhotosChangeTimestamp` datetime DEFAULT NULL
```
</details>

### rets_openhouse
<details>
<summary>Click to see all columns for this table</summary>

```
`lid int(11)` NOT NULL COMMENT 'ID',
`L_ListingID` varchar(255) NOT NULL COMMENT 'SystemID',
`L_DisplayId` varchar(255) NOT NULL COMMENT 'MLS #',
`OpenHouseDate` date NOT NULL COMMENT 'OpenHouseDate',
`OH_StartTime` time NOT NULL COMMENT 'Start Time',
`OH_EndTime` time NOT NULL COMMENT 'End Time',
`OH_StartDate` date NOT NULL COMMENT 'Start Date',
`OH_EndDate` date NOT NULL COMMENT 'End date',
`all_data` longtext NOT NULL COMMENT 'All API data',
`updated_date` datetime NOT NULL COMMENT 'modification date',
`up_date` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
`API_OH_StartDate` varchar(50) DEFAULT NULL,
`API_OH_EndDate` varchar(50) DEFAULT NULL
```
</details>

## Known Issues 
- Exiting the lightbox on smaller screens does not work properly.
- Filtering using the 'Sort by' filter does not reset to the first page.
- The 'Show more' button on the property detail page may glitch and disappear when resizing the browser.

