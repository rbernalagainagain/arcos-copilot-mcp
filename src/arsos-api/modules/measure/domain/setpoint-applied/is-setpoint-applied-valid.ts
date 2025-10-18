export function isSetpointAppliedValid(
  reference: number | null,
  applied: number,
): boolean {
  if (!reference) {
    return false;
  }

  return applied < reference;
}
