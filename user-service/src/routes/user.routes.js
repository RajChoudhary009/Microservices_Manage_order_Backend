const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

router.post('/', userController.create);
router.get('/:id', userController.getOne);

module.exports = router;
