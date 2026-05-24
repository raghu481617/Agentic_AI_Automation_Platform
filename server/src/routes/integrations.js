const express = require('express');
const { body } = require('express-validator');
const { requireAuth } = require('../middleware/auth');
const controller = require('../controllers/integrationController');

const router = express.Router();

router.get('/api/integrations', requireAuth, controller.list);
router.get('/api/integrations/status', requireAuth, controller.status);
router.get('/api/integrations/oauth/error', requireAuth, controller.oauthError);
router.get('/api/integrations/oauth/:provider/start', requireAuth, controller.startOAuth);
router.get('/api/integrations/oauth/:provider/callback', requireAuth, controller.callback);
router.post(
  '/api/integrations',
  requireAuth,
  [
    body('provider').isString().notEmpty(),
    body('accessToken').optional().isString(),
    body('refreshToken').optional().isString(),
    body('scopes').optional().isArray(),
    body('expiresAt').optional().isISO8601(),
    body('metadata').optional().isObject()
  ],
  controller.upsert
);
router.post('/api/integrations/:provider/disconnect', requireAuth, controller.disconnect);

module.exports = router;
