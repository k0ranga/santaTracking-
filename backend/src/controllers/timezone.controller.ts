import type { Request, Response } from "express";

import { getChronologicalRoute } from "../services/timezone.service.js";

export const fetchChronologicalRoute = async (req: Request, res: Response) => {
    try {
        const { year } = req.query;

        if (year !== undefined &&
            (typeof year !== "string" || !/^[1-9]\d{3}$/.test(year))) {
            return res.status(400).json({
                success: false,
                message: "Invalid year"
            });
        }

        const selectedYear = year
            ? Number(year)
            : new Date().getFullYear();
        const chronologicalRoute
            = await getChronologicalRoute(selectedYear);
        res.status(200).json({
            success: true,
            count: chronologicalRoute
                .length,
            data: chronologicalRoute

        });

    } catch (e) {
        console.error(e);
        res.status(500).json({
            success: false,
            message: 'Failed due to server issue'
        });
    }
}