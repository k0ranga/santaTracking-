import { Router } from "express";

import {fetchChronologicalRoute} from "../controllers/timezone.controller.js";
const router = Router();

router.get("/", fetchChronologicalRoute);

export default router;
// router.get("/")