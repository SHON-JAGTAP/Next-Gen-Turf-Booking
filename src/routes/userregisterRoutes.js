const express = require('express');
const router = express.Router();

const  registerUserController  = require('../controllers/registerUserController');

router.post('/', registerUserController.createRegisterUser);
router.get('/:id', registerUserController.getUser);

module.exports = router;
