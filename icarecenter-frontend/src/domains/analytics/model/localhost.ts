const LOOPBACK_IPV4_PATTERN =
  /^127\.(?:25[0-5]|2[0-4]\d|1?\d?\d)\.(?:25[0-5]|2[0-4]\d|1?\d?\d)\.(?:25[0-5]|2[0-4]\d|1?\d?\d)$/;
const EXPANDED_LOOPBACK_IPV6_PATTERN =
  /^(?:(?:0{1,4}:){7}0{0,3}1|(?:0{1,4}:){1,6}:0{0,3}1|::0{0,3}1)$/;
const IPV4_MAPPED_PREFIX_PATTERN = /^(?:::ffff:|(?:0{1,4}:){5}ffff:)/;

const normalizeHostname = (hostname: string): string => {
  const trimmed = hostname.trim().toLowerCase();
  if (!trimmed) {
    return "";
  }

  const unbracketed =
    trimmed.startsWith("[") && trimmed.endsWith("]")
      ? trimmed.slice(1, -1)
      : trimmed;

  const zoneIndex = unbracketed.indexOf("%");
  const withoutZone =
    zoneIndex === -1 ? unbracketed : unbracketed.slice(0, zoneIndex);

  return withoutZone.endsWith(".") ? withoutZone.slice(0, -1) : withoutZone;
};

export const isLocalhostHostname = (hostname: string): boolean => {
  const normalized = normalizeHostname(hostname);
  if (!normalized) {
    return false;
  }

  if (
    normalized === "localhost" ||
    normalized.endsWith(".localhost") ||
    normalized === "0.0.0.0" ||
    LOOPBACK_IPV4_PATTERN.test(normalized) ||
    EXPANDED_LOOPBACK_IPV6_PATTERN.test(normalized)
  ) {
    return true;
  }

  if (IPV4_MAPPED_PREFIX_PATTERN.test(normalized)) {
    const mappedIpv4 = normalized.replace(IPV4_MAPPED_PREFIX_PATTERN, "");
    return LOOPBACK_IPV4_PATTERN.test(mappedIpv4);
  }

  return false;
};

export const shouldTrackHostname = (hostname?: string): boolean => {
  if (!hostname) {
    return false;
  }

  return !isLocalhostHostname(hostname);
};
