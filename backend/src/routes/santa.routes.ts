import { Router } from "express";

import {
    fetchLiveSantaLocation,
    fetchReplaySantaLocation
} from "../controllers/santa.controller.js";

const router = Router();

router.get("/live", fetchLiveSantaLocation);

router.get("/replay", fetchReplaySantaLocation);

export default router;