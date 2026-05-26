import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

type RazorpayCredentials = {
  keyId?: string;
  keySecret?: string;
  source: "env" | ".env.local" | "mixed";
};

const RAZORPAY_ENV_KEYS = new Set([
  "NEXT_PUBLIC_RAZORPAY_KEY_ID",
  "RAZORPAY_KEY_ID",
  "RAZORPAY_KEY_SECRET",
]);

function cleanEnvValue(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function parseEnvValue(rawValue: string) {
  let value = rawValue.trim();
  const quote = value[0];

  if (
    (quote === "\"" || quote === "'" || quote === "`") &&
    value[value.length - 1] === quote
  ) {
    value = value.slice(1, -1);
  }

  if (quote === "\"") {
    value = value.replace(/\\n/g, "\n").replace(/\\r/g, "\r");
  }

  return value.replace(/\\\$/g, "$").trim();
}

function readLocalRazorpayEnv() {
  const envPath = path.join(process.cwd(), ".env.local");
  const values: Partial<Record<string, string>> = {};

  if (!existsSync(envPath)) {
    return values;
  }

  const lines = readFileSync(envPath, "utf8").split(/\r?\n/);

  for (const line of lines) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (!match) {
      continue;
    }

    const key = match[1];
    if (!RAZORPAY_ENV_KEYS.has(key)) {
      continue;
    }

    values[key] = parseEnvValue(match[2] ?? "");
  }

  return values;
}

function isPlaceholder(value: string | undefined) {
  return (
    !value ||
    value.includes("your_key_id_here") ||
    value.includes("your_razorpay_test_secret_here")
  );
}

export function getRazorpayCredentials(): RazorpayCredentials {
  const envKeyId = cleanEnvValue(
    process.env.RAZORPAY_KEY_ID ?? process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
  );
  const envKeySecret = cleanEnvValue(process.env.RAZORPAY_KEY_SECRET);

  const shouldReadLocalFile = process.env.NODE_ENV !== "production";
  const localEnv = shouldReadLocalFile ? readLocalRazorpayEnv() : {};
  const localKeyId = cleanEnvValue(
    localEnv.RAZORPAY_KEY_ID ?? localEnv.NEXT_PUBLIC_RAZORPAY_KEY_ID
  );
  const localKeySecret = cleanEnvValue(localEnv.RAZORPAY_KEY_SECRET);

  if (shouldReadLocalFile && localKeyId && localKeySecret) {
    return {
      keyId: localKeyId,
      keySecret: localKeySecret,
      source:
        localKeyId === envKeyId && localKeySecret === envKeySecret
          ? "env"
          : ".env.local",
    };
  }

  return {
    keyId: isPlaceholder(envKeyId) ? localKeyId : envKeyId,
    keySecret: isPlaceholder(envKeySecret) ? localKeySecret : envKeySecret,
    source: localKeyId || localKeySecret ? "mixed" : "env",
  };
}
