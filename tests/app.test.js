const request = require('supertest');
const app = require('../app');

describe('DevOps Web Application', () => {

    test('GET / returns status 200', async () => {
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
    });

    test('GET / displays Hola Mundo', async () => {
        const response = await request(app).get('/');
        expect(response.text).toContain('Hola Mundo!');
    });

    test('GET /health returns OK', async () => {
        const response = await request(app).get('/health');
        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('OK');
    });

});
