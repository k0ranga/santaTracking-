import axios from "axios";

import type { SantaLocation } from "../types/location.js";

import {
  parseCoordinates
} from "../utils/coordinates.js";

const LOCATION_URL =
  "https://data.iana.org/time-zones/tzdb/zone.tab";

const countryNames = new Intl.DisplayNames(
  ["en"],
  { type: "region" }
);

let locationCache: SantaLocation[] | null = null;

export const getLocations = async (): Promise<SantaLocation[]> => {

  if (locationCache) {
    return locationCache;
  }

  const response = await axios.get<string>(LOCATION_URL, {
    responseType: "text",
    timeout: 10000
  });

  const lines = response.data
    .split(/\r?\n/)
    .filter(line => line.trim() && !line.startsWith("#"));

  const locations: SantaLocation[] = lines.map(line => {
    const [countryCode, coordinates, timezone] =
      line.split("\t");

    const { latitude, longitude } =
      parseCoordinates(coordinates);

    const city =
      timezone.split("/").pop()?.replaceAll("_", " ")
      ?? timezone;

    return {
      country: countryNames.of(countryCode) ?? countryCode,
      countryCode,
      city,
      latitude,
      longitude,
      timezone
    };
  });

  if (!locations.length) {
    throw new Error("No locations retrieved");
  }

  locationCache = locations;

  return locations;
};