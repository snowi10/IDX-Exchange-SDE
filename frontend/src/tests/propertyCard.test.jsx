import { BrowserRouter } from 'react-router';
import { test, describe, expect } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PropertyCard } from '../pages/listings-page/components/property-card/PropertyCard';

const mockId = 1;
const mockPhotos = {};
const mockPrice = 100;
const mockAddress = '123 Street Dr';
const mockZip = 45678;
const mockCity = 'Irvine';
const mockState = 'CA';
const mockBeds = 1; 
const mockBaths = 2;
const mockSqft = 70000;

describe ('PropertyCard', () => {
    test('displaying PropertyCard component', async () => 	{
	render(<BrowserRouter>
		<PropertyCard 
		id = {mockId} 
		photos = {mockPhotos} 
		price = {mockPrice} 
		address = {mockAddress} 
		zip = {mockZip} 
		city = {mockCity} 
		state = {mockState} 
		beds = {mockBeds} 
		baths = {mockBaths} 
		sqft = {mockSqft}/>
	    </ BrowserRouter>);

	expect(screen.getByText(`$${mockPrice}`)).toBeInTheDocument();
	expect(screen.getByText((_, element) => element.textContent == `Beds: ${mockBeds} | Baths: ${mockBaths} | Sqft: ${mockSqft}`)).toBeInTheDocument();
	expect(screen.getByText(`${mockAddress}, ${mockCity}, ${mockState} ${mockZip}`)).toBeInTheDocument();
    });

	test('clicking on PropertyCard component', async () => {
		render(<BrowserRouter>
		<PropertyCard 
		id = {mockId} 
		photos = {mockPhotos} 
		price = {mockPrice} 
		address = {mockAddress} 
		zip = {mockZip} 
		city = {mockCity} 
		state = {mockState} 
		beds = {mockBeds} 
		baths = {mockBaths} 
		sqft = {mockSqft}/>
	    </ BrowserRouter>);

		expect(window.location.pathname).not.toBe(`/property/${mockId}`);

		fireEvent.click(screen.getByText(`$${mockPrice}`));
		expect(window.location.pathname).toBe(`/property/${mockId}`);
	});
});
