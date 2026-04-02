const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../../database.sqlite'),
  logging: false,
});

const User = require('./User')(sequelize, DataTypes);
const FinancialRecord = require('./FinancialRecord')(sequelize, DataTypes);

// Associations
User.hasMany(FinancialRecord, { foreignKey: 'created_by', as: 'records' });
FinancialRecord.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

module.exports = {
  sequelize,
  User,
  FinancialRecord,
};
