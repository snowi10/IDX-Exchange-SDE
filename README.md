# IDX-Exchange-SDE
A real estate marketplace website for an internship project at IDX Exchange.
## Tech Stack
- MySql
- Express.js
- React.js
- React Router
## Current Features
- Filter by city, zip code, beds, baths, max price, and/or min price.
- Sort by price, date listed, square feet, or beds with order by low-to-high or high-to-low.
- Pagination for moving through pages of properties.
- Navigation to property detail page.
- Lightbox to show property photos.
- Google maps embedded API to show location of property.
## WIP 
- Add more description in property detail page.
- Restore history when moving back a page.
## API Endpoints
```
/api/properties?{params}
```
- Returns a list of properties with the following optional parameters:
    - limit
    - offset
    - city
    - zip
    - beds
    - baths
    - minPrice
    - maxPrice
```
/api/properties/:id
```
- Returns a property with the specified ID.
```
/api/properties/:id/openhouse
```
- Returns the openhouse details of a property with the specified ID.
## Setup
## Database Summary
