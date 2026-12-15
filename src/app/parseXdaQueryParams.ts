const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAIL_MAX_LENGTH = 254;

type XdaQueryParams = {
  loginHint?: string;
  essentialAcrs?: string[];
};

function parseXdaQueryParams(
  query: Record<string, unknown>,
  supportedAcrs: readonly string[]
): XdaQueryParams {
  return {
    loginHint: parseEmail(query.email),
    essentialAcrs: parseEssentialAcrs(query.essential_acrs, supportedAcrs),
  };
}

function parseEmail(rawEmail: unknown): string | undefined {
  if (rawEmail === undefined) {
    return undefined;
  }
  if (typeof rawEmail !== "string") {
    console.warn(
      `Ignoring invalid "email" query param: ${JSON.stringify(rawEmail)}`
    );
    return undefined;
  }

  const email = rawEmail.trim();
  if (email.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(email)) {
    console.warn(
      `Ignoring invalid "email" query param: ${JSON.stringify(rawEmail)}`
    );
    return undefined;
  }

  return email;
}

function parseEssentialAcrs(
  rawEssentialAcrs: unknown,
  supportedAcrs: readonly string[]
): string[] | undefined {
  if (rawEssentialAcrs === undefined) {
    return undefined;
  }
  if (typeof rawEssentialAcrs !== "string") {
    console.warn(
      `Ignoring invalid "essential_acrs" query param: ${JSON.stringify(rawEssentialAcrs)}`
    );
    return undefined;
  }

  const acrs = rawEssentialAcrs.split(/\s+/).filter((acr) => acr !== "");

  const validAcrs: string[] = [];
  const rejectedAcrs: string[] = [];
  for (const acr of acrs) {
    if (!supportedAcrs.includes(acr)) {
      rejectedAcrs.push(acr);
    } else if (!validAcrs.includes(acr)) {
      validAcrs.push(acr);
    }
  }

  if (rejectedAcrs.length > 0) {
    console.warn(
      `Ignoring unsupported values in "essential_acrs" query param: ${JSON.stringify(rejectedAcrs)}`
    );
  }

  return validAcrs.length > 0 ? validAcrs : undefined;
}

export { parseXdaQueryParams };
export type { XdaQueryParams };
