import express from 'express';
const jobRouter=express.Router();
import { registerJob,getJob,getJobById,updateJob } from '../controllers/job.controller.js';
import {isAuthenticated} from '../middleware/isAuthenticated.js';

jobRouter.route("/register-job").post(isAuthenticated,registerJob);
jobRouter.route("/get-job").get(isAuthenticated,getJob);
jobRouter.route("/:id").get(isAuthenticated,getJobById);
jobRouter.route("/:id").put(isAuthenticated,updateJob);

export default jobRouter;