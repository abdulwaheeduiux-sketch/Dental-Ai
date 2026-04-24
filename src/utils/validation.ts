export const MIN_PASSWORD_LENGTH = 8;

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function getRequiredError(label: string) {
  return `${label} is required`;
}
