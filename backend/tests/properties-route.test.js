const request = require('supertest');
const app = require('../main.js');

// TODO: Get server to close after tests.

describe('GET /api/properties', () => {
    const TOTAL_PROP = 55212;
    const TEST_NUM = 5;
    const TEST_PRICE = 700000;
    const TEST_CITY = 'Irvine';
    const TEST_ZIP = 92602;

    test('should get properties', async () => {
	const res = await request(app).get('/api/properties');
	expect(res.statusCode).toBe(200);
	expect(res.body.total).toBe(TOTAL_PROP);
    });

    test('should get paginated properties', async () => {
	const res = await request(app).get('/api/properties?limit=30&offset=20');
	expect(res.statusCode).toBe(200);
    });

    test('should get number of beds', async () => {
	const res = await request(app).get(`/api/properties?beds=${TEST_NUM}`);
	expect(res.statusCode).toBe(200);
    });

    test('should get number of baths', async () => {
	const res = await request(app).get(`/api/properties?baths=${TEST_NUM}`);
	expect(res.statusCode).toBe(200);
    });

    test('should get number of max price', async () => {
	const res = await request(app).get(`/api/properties?maxPrice=${TEST_PRICE}`);
	expect(res.statusCode).toBe(200);
    });

    test('should get number of min price', async () => {
	const res = await request(app).get(`/api/properties?minPrice=${TEST_PRICE}`);
	expect(res.statusCode).toBe(200);
    });

    test('should get city', async () => {
	const res = await request(app).get(`/api/properties?city=${TEST_CITY}`);
	expect(res.statusCode).toBe(200);
    });

    test('should get zip code', async () => {
	const res = await request(app).get(`/api/properties?zip=${TEST_ZIP}`);
	expect(res.statusCode).toBe(200);
    });
});

describe('invalid GET /api/properties', () => {
    const INVALID_LIMIT = 5000;
    const INVALID_NUM = -1;

    test('should not get properties with invalid limit', async () => {
	const res = await request(app).get(`/api/properties?limit=${INVALID_LIMIT}`);
	expect(res.statusCode).toBe(400);
	expect(res.body.error).toBe('Invalid limit');
    });

    test('should not get properties with invalid offset', async () => {
	const res = await request(app).get(`/api/properties?offset=${INVALID_NUM}`);
	expect(res.statusCode).toBe(400);
	expect(res.body.error).toBe('Invalid offset');
    });

    test('should not get properties with invalid number of beds', async () => {
	const res = await request(app).get(`/api/properties?beds=${INVALID_NUM}`);
	expect(res.statusCode).toBe(400);
	expect(res.body.error).toBe('Invalid bed count');
    });

    test('should not get properties with invalid number of baths', async () => {
	const res = await request(app).get(`/api/properties?baths=${INVALID_NUM}`);
	expect(res.statusCode).toBe(400);
	expect(res.body.error).toBe('Invalid bath count');
    });

    test('should not get properties with invalid price', async () => {
	const res = await request(app).get(`/api/properties?maxPrice=${INVALID_NUM}`);
	expect(res.statusCode).toBe(400);
	expect(res.body.error).toBe('Invalid max price');
    });

    test('should not get properties with invalid price', async () => {
	const res = await request(app).get(`/api/properties?minPrice=${INVALID_NUM}`);
	expect(res.statusCode).toBe(400);
	expect(res.body.error).toBe('Invalid min price');
    });
});

describe('GET /api/properties/:id', () => {
    const VALID_ID = 444185203;
    const UNKNOWN_ID = 1;
    const INVALID_ID = 'invalid_id';

    test('should get a property', async () => {
	const res = await request(app).get(`/api/properties/${VALID_ID}`);
	expect(res.statusCode).toBe(200);
	expect(parseInt(res.body.L_ListingID)).toBe(VALID_ID);
    });

    test('should not find property', async () => {
	const res = await request(app).get(`/api/properties/${UNKNOWN_ID}`);
	expect(res.statusCode).toBe(404);
	expect(res.body.error).toBe('Unknown ID');
    });

    test('should not get a property', async () => {
	const res = await request(app).get(`/api/properties/${INVALID_ID}`);
	expect(res.statusCode).toBe(400);
	expect(res.body.error).toBe('Invalid ID');
    });
});

describe('GET /api/properties/:id/openhouse', () => {
    const VALID_ID = 1191059254;
    const EMPTY_ID = 444185203;
    const UNKNOWN_ID = 1;
    const INVALID_ID = 'invalid_id';

    test('should get openhouse information', async () => {
	const res = await request(app).get(`/api/properties/${VALID_ID}/openhouse`); 
	expect(res.statusCode).toBe(200);
    });

    test('should get empty openhouse information', async () => {
	const res = await request(app).get(`/api/properties/${EMPTY_ID}/openhouse`); 
	expect(res.statusCode).toBe(200);
    });

    test('should not find property', async () => {
	const res = await request(app).get(`/api/properties/${UNKNOWN_ID}/openhouse`);
	expect(res.statusCode).toBe(404);
	expect(res.body.error).toBe('Unknown ID');
    });

    test('should not get a property', async () => {
	const res = await request(app).get(`/api/properties/${INVALID_ID}/openhouse`);
	expect(res.statusCode).toBe(400);
	expect(res.body.error).toBe('Invalid ID');
    });
});
