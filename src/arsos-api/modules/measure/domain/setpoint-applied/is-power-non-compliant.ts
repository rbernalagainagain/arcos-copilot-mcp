export function isPowerNonCompliant(p: {
  setpointMotive: number | null;
  activePower: number | null;
  setpointReceived: number | null;
}): boolean {
  return (
    p.setpointMotive != null &&
    p.setpointMotive !== 0 &&
    p.activePower != null &&
    p.setpointReceived != null &&
    p.activePower > p.setpointReceived
  );
}
