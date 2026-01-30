import express from 'express';
const userrouter=express.Router();
import {register} from '../controllers/user.controller.js'
import {login} from '../controllers/user.controller.js'
import {logout} from '../controllers/user.controller.js'
// import {updateProfile} from '../controllers/user.controller.js'
// import isAuthenticated from '../middleware/isAuthenticated.js';
userrouter.route("/register").post(register);
userrouter.route("/login").post(login);
userrouter.route("/logout").get(logout)
// userrouter.route("/update").post(isAuthenticated,updateProfile);

export default userrouter;