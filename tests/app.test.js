const request = require('supertest');
const app = require('../index');

describe('GET /health', () => {
    it('should return status UP with 200 OK', async () => {
        const res = await request(app).get('/health');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('status', 'UP');
    });
});
