import { TZDate } from "@date-fns/tz";
import { getLocations } from "./location.service.js";

export const getChronologicalRoute = async (
    year: number = new Date().getFullYear()
): Promise<RouteLocation[]> => {
    const locations = await getLocations();

    return locations
        .map((it) => {
            const timezone = it?.timezone?.trim();
            const now = new Date();
            //   const arrivalTime = new TZDate(year, 11, 25, 0, 0, 0, timezone);
            const arrivalTime = new TZDate(
                now.getUTCFullYear(),
                now.getUTCMonth(),
                now.getUTCDate(),
                0, 0, 0,
                timezone
            );

            if (Number.isNaN(arrivalTime.getTime())) {
                console.warn("Skipping location with invalid timezone:", it);
                return null;
            }

            return {
                ...it,
                arrivalTime: arrivalTime.toISOString(),
                arrivalTimestamp: arrivalTime.getTime(),
            };
        })
        .filter((item): item is RouteLocation => item !== null)
        .sort((a, b) => a.arrivalTimestamp - b.arrivalTimestamp);

    return arrivalSequence;
};