import { PowerStatus } from './power-status';

const OVER_10 = 1.1;
const OVER_5 = 1.05;

export function calculatePowerStatus(
  activePower: number,
  setpoint: number,
  hmiStatus: string,
): PowerStatus {
  if (activePower > setpoint) {
    const statuses = hmiStatus
      .split(',')
      .map((status) => status.trim())
      .filter(Boolean);

    if (statuses.includes('nonCompliant')) {
      return 'nonCompliant';
    }
    if (activePower > OVER_10 * setpoint) {
      return 'over10%';
    }
    if (activePower > OVER_5 * setpoint) {
      return 'over5%';
    }
  }

  return 'default';
}
