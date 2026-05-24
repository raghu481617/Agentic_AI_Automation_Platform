const express = require('express');
const { body } = require('express-validator');
const { requireAuth } = require('../middleware/auth');
const controller = require('../controllers/workflowController');

const router = express.Router();

router.get('/api/workflows/dashboard', requireAuth, controller.dashboard);

router.get('/api/workflows', requireAuth, controller.list);

router.get('/api/workflows/demo', requireAuth, controller.demo);

router.post(
  '/api/workflows/generate',
  requireAuth,
  [body('prompt').isString().notEmpty()],
  controller.generate
);

router.post(
  '/api/workflows',
  requireAuth,
  [
    body('name').isString().notEmpty(),
    body('description').optional().isString(),
    body('status').optional().isIn(['draft', 'active', 'paused', 'archived']),
    body('trigger').optional().isObject(),
    body('nodes').optional().isArray(),
    body('edges').optional().isArray(),
    body('tags').optional().isArray()
  ],
  controller.create
);

router.get('/api/workflows/:id', requireAuth, controller.getOne);

router.put(
  '/api/workflows/:id',
  requireAuth,
  [
    body('name').optional().isString().notEmpty(),
    body('description').optional().isString(),
    body('status').optional().isIn(['draft', 'active', 'paused', 'archived']),
    body('trigger').optional().isObject(),
    body('nodes').optional().isArray(),
    body('edges').optional().isArray(),
    body('tags').optional().isArray(),
    body('version').optional().isInt({ min: 1 })
  ],
  controller.update
);

router.post('/api/workflows/:id/duplicate', requireAuth, controller.duplicate);

router.post('/api/workflows/:id/execute', requireAuth, controller.execute);

router.delete('/api/workflows/:id', requireAuth, controller.remove);

module.exports = router;
