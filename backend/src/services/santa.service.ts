import { getChronologicalRoute } from "./timezone.service.js";

export const getSantaLocation = async (
    year: number,
    currentTime: number = Date.now()
) => {
    const route = await getChronologicalRoute(year);

    const totalCountries = route.length;

    if (totalCountries === 0) {
        return {
            status: "EMPTY_ROUTE",
            currentTime,
            santaLat: null,
            santaLong: null,
            previousDestination: null,
            nextDestination: null,
            countriesVisited: 0,
            totalCountries,
            segmentProgress: 0,
            overallProgress: 0
        };
    }

    const startTime = route[0]!.arrivalTimestamp;
    const endTime = route[totalCountries - 1]!.arrivalTimestamp;

    const nextIndex = route.findIndex(
        it => it.arrivalTimestamp > currentTime
    );

    if (nextIndex === 0) {
        return {
            status: "NOT_STARTED",
            currentTime,
            santaLat: null,
            santaLong: null,
            previousDestination: null,
            nextDestination: route[0]!,
            countriesVisited: 0,
            totalCountries,
            segmentProgress: 0,
            overallProgress: 0
        };
    }

    if (nextIndex === -1) {
        const lastStop = route[totalCountries - 1]!;

        return {
            status: "COMPLETED",
            currentTime,
            santaLat: lastStop.latitude,
            santaLong: lastStop.longitude,
            previousDestination: lastStop,
            nextDestination: null,
            countriesVisited: totalCountries,
            totalCountries,
            segmentProgress: 1,
            overallProgress: 1
        };
    }

    const previousDestination = route[nextIndex - 1]!;
    const nextDestination = route[nextIndex]!;

    const segmentProgress =
        (currentTime - previousDestination.arrivalTimestamp) /
        (nextDestination.arrivalTimestamp -
            previousDestination.arrivalTimestamp);

    const overallProgress =
        (currentTime - startTime) / (endTime - startTime);

    const santaLat =
        previousDestination.latitude +
        (nextDestination.latitude - previousDestination.latitude) *
            segmentProgress;

    const longitudeDifference =
        ((nextDestination.longitude -
            previousDestination.longitude + 540) % 360) - 180;

    const santaLong =
        ((previousDestination.longitude +
            longitudeDifference * segmentProgress + 540) % 360) - 180;

    return {
        status: "IN_TRANSIT",
        currentTime,
        santaLat,
        santaLong,
        previousDestination,
        nextDestination,
        countriesVisited: nextIndex,
        totalCountries,
        segmentProgress,
        overallProgress
    };
};