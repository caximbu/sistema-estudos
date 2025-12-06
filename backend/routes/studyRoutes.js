const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const studyController = require('../controllers/studyController');

// Proteger todas as rotas abaixo
router.use(authMiddleware);

router.post('/', studyController.createStudy);
router.get('/', studyController.getStudies);

module.exports = router;
