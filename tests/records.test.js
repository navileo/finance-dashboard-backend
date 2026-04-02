const request = require('supertest');
const app = require('../src/app');
const { sequelize, User, FinancialRecord } = require('../src/models');

describe('Financial Record Endpoints', () => {
  let adminToken;
  let analystToken;
  let viewerToken;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@example.com',
      password: 'password',
      role: 'admin',
    });

    const analyst = await User.create({
      name: 'Analyst',
      email: 'analyst@example.com',
      password: 'password',
      role: 'analyst',
    });

    const viewer = await User.create({
      name: 'Viewer',
      email: 'viewer@example.com',
      password: 'password',
      role: 'viewer',
    });

    const loginResAdmin = await request(app)
      .post('/auth/login')
      .send({ email: 'admin@example.com', password: 'password' });
    adminToken = loginResAdmin.body.token;

    const loginResAnalyst = await request(app)
      .post('/auth/login')
      .send({ email: 'analyst@example.com', password: 'password' });
    analystToken = loginResAnalyst.body.token;

    const loginResViewer = await request(app)
      .post('/auth/login')
      .send({ email: 'viewer@example.com', password: 'password' });
    viewerToken = loginResViewer.body.token;
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should allow admin to create a record', async () => {
    const res = await request(app)
      .post('/records')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        amount: 1000,
        type: 'income',
        category: 'salary',
        date: '2026-04-01',
      });
    
    expect(res.statusCode).toEqual(201);
    expect(Number(res.body.amount)).toEqual(1000);
  });

  it('should forbid analyst from creating a record', async () => {
    const res = await request(app)
      .post('/records')
      .set('Authorization', `Bearer ${analystToken}`)
      .send({
        amount: 500,
        type: 'expense',
        category: 'rent',
        date: '2026-04-01',
      });
    
    expect(res.statusCode).toEqual(403);
  });

  it('should allow analyst to view records', async () => {
    const res = await request(app)
      .get('/records')
      .set('Authorization', `Bearer ${analystToken}`);
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.records).toBeInstanceOf(Array);
  });

  it('should forbid viewer from viewing records', async () => {
    const res = await request(app)
      .get('/records')
      .set('Authorization', `Bearer ${viewerToken}`);
    
    expect(res.statusCode).toEqual(403);
  });

  it('should allow viewer to view dashboard summary', async () => {
    const res = await request(app)
      .get('/dashboard/summary')
      .set('Authorization', `Bearer ${viewerToken}`);
    
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('income');
    expect(res.body).toHaveProperty('expense');
  });
});
