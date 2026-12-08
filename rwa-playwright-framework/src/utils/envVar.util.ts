function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.length > 0;
}

export function getEnvVar(name: string): string {
  const value = process.env[name];

  if (!isNonEmptyString(value)) {
    throw new Error(
      `Environment variable "${name}" is not defined or is empty`,
    );
  }

  return value;
}
