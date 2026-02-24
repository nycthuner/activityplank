import ActivityController from "./controller";
import { Router } from "express";

const router = Router()

const activity = new ActivityController()

router.get('/summary', (req, res)=> activity.summary(req, res))
router.get('/action_trends', (req, res)=> activity.actionTrends(req, res))


export default router