export interface SantaLocation {
  country: string;
  countryCode: string;
  city: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface RouteLocation extends SantaLocation {
    arrivalUTC: string;
    arrivalTimestamp: number;
}