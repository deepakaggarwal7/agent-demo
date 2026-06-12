const request = require('supertest');
const app = require('../src/app');

describe('POST /multiply', () => {
  it('returns the product of two positive integers', async () => {
    const res = await request(app).post('/multiply').send({ a: 3, b: 4 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 12 });
  });

  it('handles negative numbers', async () => {
    const res = await request(app).post('/multiply').send({ a: -5, b: 3 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: -15 });
  });

  it('handles floating point numbers', async () => {
    const res = await request(app).post('/multiply').send({ a: 1.5, b: 2 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 3 });
  });

  it('handles zeros', async () => {
    const res = await request(app).post('/multiply').send({ a: 0, b: 5 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 0 });
  });

  it('returns 400 when a is missing', async () => {
    const res = await request(app).post('/multiply').send({ b: 4 });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
    expect(res.body.error).toMatch(/"a" is required/);
  });

  it('returns 400 when b is missing', async () => {
    const res = await request(app).post('/multiply').send({ a: 3 });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
    expect(res.body.error).toMatch(/"b" is required/);
  });

  it('returns 400 when body is empty', async () => {
    const res = await request(app).post('/multiply').send({});
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('returns 400 when a is a non-numeric string', async () => {
    const res = await request(app).post('/multiply').send({ a: 'foo', b: 4 });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('returns 400 when a is null', async () => {
    const res = await request(app).post('/multiply').send({ a: null, b: 4 });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('returns 400 when unknown fields are present', async () => {
    const res = await request(app).post('/multiply').send({ a: 1, b: 2, c: 3 });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});
