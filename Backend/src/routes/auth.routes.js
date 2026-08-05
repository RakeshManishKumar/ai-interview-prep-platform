const {Router}  = require('express');
const authRouter = Router();
const authController = require('../controllers/auth.controlllers');
const authMiddleware = require('../middlewares/auth.middleware');

/**
 * @route POST /api/auth/register
 * @desc register a new user with username and email
 * @access public
 */

authRouter.post("/register",authController.registerUserController)

/**
 * @route POST /api/auth/login
 * @desc login a user with email and password
 * @access public
 */
authRouter.post("/login",authController.loginUserController)

/**
 * @route POST /api/auth/logout
 * @desc logout a user
 * @access private
 */
authRouter.get("/logout",authController.logoutUserController)


/**
 * @route  GET/api/auth/get-me
 * @description get the current user
 * @access private
 */
authRouter.get("/get-me",authMiddleware,authController.getMeController)

module.exports = authRouter;

