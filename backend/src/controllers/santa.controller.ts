import type {
    Request,
    Response,
    NextFunction
} from "express";

import { getSantaLocation } from "../services/santa.service.js";

export const fetchLiveSantaLocation = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const currentTime = Date.now();
        const year = new Date(currentTime).getUTCFullYear();

        const location = await getSantaLocation(
            year,
            currentTime
        );

        res.status(200).json({
            success: true,
            mode: "LIVE",
            year,
            data: location
        });

    } catch (error) {
        next(error);
    }
};

export const fetchReplaySantaLocation = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { year, timestamp } = req.query;

        if (
            typeof year !== "string" ||
            typeof timestamp !== "string" ||
            !/^\d{4}$/.test(year) ||
            !/^-?\d+$/.test(timestamp)
        ) {
            res.status(400).json({
                success: false,
                message: "Valid year and timestamp are required"
            });
            return;
        }

        const selectedYear = Number(year);
        const selectedTimestamp = Number(timestamp);
        const currentYear = new Date().getUTCFullYear();

        if (
            selectedYear < 1900 ||
            selectedYear > currentYear
        ) {
            res.status(400).json({
                success: false,
                message: "Unsupported Christmas year"
            });
            return;
        }

        if (
            !Number.isSafeInteger(selectedTimestamp) ||
            new Date(selectedTimestamp).getUTCFullYear()
                !== selectedYear
        ) {
            res.status(400).json({
                success: false,
                message: "Invalid timestamp for selected year"
            });
            return;
        }

        const location = await getSantaLocation(
            selectedYear,
            selectedTimestamp
        );

        res.status(200).json({
            success: true,
            mode: "REPLAY",
            year: selectedYear,
            data: location
        });

    } catch (error) {
        next(error);
    }
};