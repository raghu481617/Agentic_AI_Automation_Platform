const express = require('express');
const { requireAuth } = require('../middleware/auth');
const controller = require('../controllers/executionController');

const router = express.Router();

router.get('/api/executions', requireAuth, controller.list);
router.get('/api/executions/:id', requireAuth, controller.getOne);
router.get('/api/executions/:id/timeline', requireAuth, controller.timeline);
router.post('/api/executions/:id/pause', requireAuth, controller.pause);
router.post('/api/executions/:id/resume', requireAuth, controller.resume);
router.post('/api/executions/:id/cancel', requireAuth, controller.cancel);

module.exports = router;
