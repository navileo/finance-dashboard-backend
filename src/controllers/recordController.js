const { FinancialRecord, User } = require('../models');
const { recordSchema } = require('../utils/validation');

const createRecord = async (req, res, next) => {
  try {
    const validatedData = recordSchema.parse(req.body);

    const record = await FinancialRecord.create({
      ...validatedData,
      created_by: req.user.id,
    });

    res.status(201).json(record);
  } catch (error) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: error.errors[0].message });
    }
    next(error);
  }
};

const getRecords = async (req, res, next) => {
  try {
    const { type, category, startDate, endDate, search, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const { Op } = require('sequelize');
    const where = {};
    if (type) where.type = type;
    if (category) where.category = category;
    
    // Date range filter
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date[Op.gte] = startDate;
      if (endDate) where.date[Op.lte] = endDate;
    }

    // Search by notes or category
    if (search) {
      where[Op.or] = [
        { category: { [Op.like]: `%${search}%` } },
        { notes: { [Op.like]: `%${search}%` } }
      ];
    }

    const { count, rows } = await FinancialRecord.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['date', 'DESC']],
      include: [{ model: User, as: 'creator', attributes: ['id', 'name', 'email'] }],
    });

    res.json({
      total: count,
      page: parseInt(page),
      limit: parseInt(limit),
      records: rows,
    });
  } catch (error) {
    next(error);
  }
};

const getRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const record = await FinancialRecord.findByPk(id, {
      include: [{ model: User, as: 'creator', attributes: ['id', 'name', 'email'] }],
    });

    if (!record) {
      return res.status(404).json({ error: 'Record not found.' });
    }

    res.json(record);
  } catch (error) {
    next(error);
  }
};

const updateRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validatedData = recordSchema.partial().parse(req.body);

    const record = await FinancialRecord.findByPk(id);
    if (!record) {
      return res.status(404).json({ error: 'Record not found.' });
    }

    await record.update(validatedData);

    res.json(record);
  } catch (error) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: error.errors[0].message });
    }
    next(error);
  }
};

const deleteRecord = async (req, res, next) => {
  try {
    const { id } = req.params;

    const record = await FinancialRecord.findByPk(id);
    if (!record) {
      return res.status(404).json({ error: 'Record not found.' });
    }

    await record.destroy();

    res.json({ message: 'Record deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRecord,
  getRecords,
  getRecord,
  updateRecord,
  deleteRecord,
};
