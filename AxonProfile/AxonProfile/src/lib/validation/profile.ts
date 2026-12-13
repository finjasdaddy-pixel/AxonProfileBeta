export function isValidUsername(value: string): boolean {
  return /^[a-zA-Z0-9_]{3,24}$/.test(value);
}

export function isValidBio(value: string): boolean {
  return value.length <= 300;
}
