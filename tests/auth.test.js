const request = require('supertest');
const app = require('../src/app');
const { sequelize, User } = require('../src/models');

describe('Auth Endpoints', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
    await User.create({
      name: 'Test Admin',
      email: 'testadmin@example.com',
      password: 'testpassword',
      role: 'admin',
      status: 'active',
    });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should login successfully with correct credentials', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({
        email: 'testadmin@example.com',
        password: 'testpassword',
      });
    
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.email).toEqual('testadmin@example.com');
  });

  it('should fail login with incorrect password', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({
        email: 'testadmin@example.com',
        password: 'wrongpassword',
      });
    
    expect(res.statusCode).toEqual(401);
    expect(res.body).toHaveProperty('error');
  });

  it('should fail login with non-existent email', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({
        email: 'nonexistent@example.com',
        password: 'password',
      });
    
    expect(res.statusCode).toEqual(401);
    expect(res.body).toHaveProperty('error');
  });
});
