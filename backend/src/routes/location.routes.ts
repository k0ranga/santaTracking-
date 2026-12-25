import { Router } from "express";

import {
    fetchLocations,
    fetchLocationByCountry
} from "../controllers/location.controller.js";

const router = Router();

router.get("/", fetchLocations);
router.get("/:countryCode", fetchLocationByCountry);

export default router;