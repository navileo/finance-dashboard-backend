const { sequelize, User } = require('./src/models');

const seed = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('Database synced for seeding.');

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'adminpassword',
      role: 'admin',
      status: 'active',
    });

    const analyst = await User.create({
      name: 'Analyst User',
      email: 'analyst@example.com',
      password: 'analystpassword',
      role: 'analyst',
      status: 'active',
    });

    const viewer = await User.create({
      name: 'Viewer User',
      email: 'viewer@example.com',
      password: 'viewerpassword',
      role: 'viewer',
      status: 'active',
    });

    console.log('Seed users created:');
    console.log('Admin: admin@example.com / adminpassword');
    console.log('Analyst: analyst@example.com / analystpassword');
    console.log('Viewer: viewer@example.com / viewerpassword');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seed();
