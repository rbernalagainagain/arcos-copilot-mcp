export function isCosPhiAcceptable(
  value: number,
  bottom?: number | null,
  top?: number | null,
): boolean {
  if (bottom == null || top == null) {
    return value < -0.981;
  }
  return value > bottom && value < top;
}
