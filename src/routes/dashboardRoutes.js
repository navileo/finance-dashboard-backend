const express = require('express');
const { getSummary, getCategories, getTrends, getRecent } = require('../controllers/dashboardController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);
router.use(authorize(['viewer', 'analyst', 'admin']));

/**
 * @swagger
 * /dashboard/summary:
 *   get:
 *     summary: Get financial summary totals
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/summary', getSummary);

/**
 * @swagger
 * /dashboard/categories:
 *   get:
 *     summary: Get category-wise totals
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/categories', getCategories);

/**
 * @swagger
 * /dashboard/trends:
 *   get:
 *     summary: Get monthly/weekly trends
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: [monthly, weekly]
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/trends', getTrends);

/**
 * @swagger
 * /dashboard/recent:
 *   get:
 *     summary: Get recent activity
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/recent', getRecent);

module.exports = router;
