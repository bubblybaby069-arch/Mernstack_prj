const express = require('express');
const { Register, Login } = require('../controllers/userCtrl');


const userRouter = express.Router();

// CURD OPERATIONS:HTTP REQUEST METHODS
//CREATE - POST
//READ - GET
//UPDATE - PUT
//DELETE - DELETE
userRouter.post('/register',Register)
userRouter.post('/login',Login)
module.exports = userRouter;