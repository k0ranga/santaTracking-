function toDecimal(
  value: string,
  degreeLength: number
): number {
  const sign = value[0] === "-" ? -1 : 1;

  const digits = value.slice(1);

  const degrees = Number(
    digits.slice(0, degreeLength)
  );

  const minutes = Number(
    digits.slice(degreeLength, degreeLength + 2)
  );

  const seconds = Number(
    digits.slice(degreeLength + 2)
  );

  return sign * (
    degrees + minutes / 60 + seconds / 3600
  );
}

export function parseCoordinates(raw: string) {
  const match = raw.match(
    /^([+-]\d{4}(?:\d{2})?)([+-]\d{5}(?:\d{2})?)$/
  );

  if (!match) {
    throw new Error(`Invalid coordinates: ${raw}`);
  }

  return {
    latitude: toDecimal(match[1], 2),
    longitude: toDecimal(match[2], 3)
  };
}

