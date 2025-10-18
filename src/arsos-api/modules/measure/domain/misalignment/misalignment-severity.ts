import { MisalignmentSeverityLevel } from './misalignment-severity-level';

export function misalignmentSeverity(value: number): MisalignmentSeverityLevel {
  if (value <= 10) return MisalignmentSeverityLevel.Success;
  if (value <= 30) return MisalignmentSeverityLevel.Warning;
  return MisalignmentSeverityLevel.Error;
}
