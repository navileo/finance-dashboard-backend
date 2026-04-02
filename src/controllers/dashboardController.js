const { FinancialRecord, sequelize } = require('../models');
const { Op } = require('sequelize');

const getSummary = async (req, res, next) => {
  try {
    const records = await FinancialRecord.findAll({
      attributes: [
        'type',
        [sequelize.fn('SUM', sequelize.col('amount')), 'total'],
      ],
      group: ['type'],
    });

    let income = 0;
    let expense = 0;

    records.forEach(r => {
      if (r.type === 'income') income = parseFloat(r.get('total'));
      if (r.type === 'expense') expense = parseFloat(r.get('total'));
    });

    res.json({
      income,
      expense,
      netBalance: income - expense,
    });
  } catch (error) {
    next(error);
  }
};

const getCategories = async (req, res, next) => {
  try {
    const categories = await FinancialRecord.findAll({
      attributes: [
        'category',
        'type',
        [sequelize.fn('SUM', sequelize.col('amount')), 'total'],
      ],
      group: ['category', 'type'],
      order: [[sequelize.col('total'), 'DESC']],
    });

    res.json(categories);
  } catch (error) {
    next(error);
  }
};

const getTrends = async (req, res, next) => {
  try {
    const { period = 'monthly' } = req.query;

    let format;
    if (period === 'monthly') {
      format = '%Y-%m';
    } else {
      format = '%Y-%W';
    }

    const trends = await FinancialRecord.findAll({
      attributes: [
        [sequelize.fn('strftime', format, sequelize.col('date')), 'timePeriod'],
        'type',
        [sequelize.fn('SUM', sequelize.col('amount')), 'total'],
      ],
      group: ['timePeriod', 'type'],
      order: [['timePeriod', 'ASC']],
    });

    res.json(trends);
  } catch (error) {
    next(error);
  }
};

const getRecent = async (req, res, next) => {
  try {
    const recent = await FinancialRecord.findAll({
      limit: 5,
      order: [['created_at', 'DESC']],
    });

    res.json(recent);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSummary,
  getCategories,
  getTrends,
  getRecent,
};
