const LOOPBACK_IPV4_PATTERN =
  /^127\.(?:25[0-5]|2[0-4]\d|1?\d?\d)\.(?:25[0-5]|2[0-4]\d|1?\d?\d)\.(?:25[0-5]|2[0-4]\d|1?\d?\d)$/;
const EXPANDED_LOOPBACK_IPV6_PATTERN =
  /^(?:(?:0{1,4}:){7}0{0,3}1|(?:0{1,4}:){1,6}:0{0,3}1|::0{0,3}1)$/;
const IPV4_MAPPED_PREFIX_PATTERN = /^(?:::ffff:|(?:0{1,4}:){5}ffff:)/;
const IPV4_WITH_PORT_PATTERN = /^(\d{1,3}(?:\.\d{1,3}){3}):\d+$/;
const BRACKETED_HOST_PATTERN = /^\[([^\]]+)\](?::\d+)?$/;

export type VisitRequestContext = {
  origin?: string | null;
  referer?: string | null;
  clientIp?: string | null;
  forwardedFor?: string | null;
};

function stripPortAndBrackets(value: string): string {
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return "";

  const bracketMatch = BRACKETED_HOST_PATTERN.exec(trimmed);
  if (bracketMatch) {
    return bracketMatch[1];
  }

  const ipv4PortMatch = IPV4_WITH_PORT_PATTERN.exec(trimmed);
  if (ipv4PortMatch) {
    return ipv4PortMatch[1];
  }

  const firstColon = trimmed.indexOf(":");
  if (firstColon !== -1 && trimmed.indexOf(":", firstColon + 1) === -1) {
    return trimmed.slice(0, firstColon);
  }

  return trimmed;
}

export function normalizeHostname(hostOrIp: string): string {
  const withoutPort = stripPortAndBrackets(hostOrIp);
  if (!withoutPort) return "";

  const zoneIndex = withoutPort.indexOf("%");
  const withoutZone =
    zoneIndex === -1 ? withoutPort : withoutPort.slice(0, zoneIndex);

  return withoutZone.endsWith(".")
    ? withoutZone.slice(0, -1)
    : withoutZone;
}

export function isLocalhostIp(ip: string): boolean {
  const normalized = normalizeHostname(ip);
  if (!normalized) return false;

  if (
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
}

export function isLocalhostHostname(hostname: string): boolean {
  const normalized = normalizeHostname(hostname);
  if (!normalized) return false;

  if (normalized === "localhost" || normalized.endsWith(".localhost")) {
    return true;
  }

  return isLocalhostIp(normalized);
}

export function isLocalhostUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.toLowerCase() === "null") {
    return false;
  }

  try {
    const parsed = new URL(trimmed);
    return isLocalhostHostname(parsed.hostname);
  } catch {
    return false;
  }
}

export function isLocalhostForwardedFor(forwardedFor: string): boolean {
  const firstHop = forwardedFor.split(",")[0]?.trim();
  return firstHop ? isLocalhostIp(firstHop) : false;
}

export function isLocalhostRequest(context: VisitRequestContext): boolean {
  if (context.origin && isLocalhostUrl(context.origin)) {
    return true;
  }

  if (context.referer && isLocalhostUrl(context.referer)) {
    return true;
  }

  if (context.clientIp && isLocalhostIp(context.clientIp)) {
    return true;
  }

  if (context.forwardedFor && isLocalhostForwardedFor(context.forwardedFor)) {
    return true;
  }

  return false;
}
