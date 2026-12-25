import type { Request, Response } from "express";

import { getLocations } from "../services/location.service.js";

export const fetchLocations = async (
    req: Request,
    res: Response
) => {
    try {
        const locations = await getLocations();

        res.status(200).json({
            success: true,
            count: locations.length,
            data: locations
        });
    } catch (error) {
        console.error(error);

        res.status(502).json({
            success: false,
            message: "Failed to retrieve locations"
        });
    }
};

export const fetchLocationByCountry = async (
    req: Request<{ countryCode: string }>,
    res: Response
) => {
    try {
        const locations = await getLocations();
        const countryCode = req.params.countryCode?.toLowerCase();
        // return res.status(200).json({
        //     debugCountryCode: countryCode
        // });
        const exactLocations = locations.filter(
            (l) => l.countryCode.toLowerCase() === countryCode
        );

        if (exactLocations.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: exactLocations,
        });
    } catch (e) {
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve location, server issue!",
        });
    }
};
