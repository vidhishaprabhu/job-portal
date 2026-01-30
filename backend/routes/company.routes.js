import express from 'express';
const companyRouter=express.Router();
import {registerCompany} from '../controllers/company.controller.js'
import {getCompany} from '../controllers/company.controller.js'
import {getCompanyById} from '../controllers/company.controller.js'
import {updateCompany} from '../controllers/company.controller.js'
import {isAuthenticated} from '../middleware/isAuthenticated.js'
companyRouter.route('/register-company').post(isAuthenticated,registerCompany);
companyRouter.route('/get-company').get(isAuthenticated,getCompany);
companyRouter.route('/:id').get(isAuthenticated,getCompanyById);
companyRouter.route('/:id').put(isAuthenticated,updateCompany);
export default companyRouter;