export enum StatusFlags {
  None = 0, // 0x00
  Available = 1 << 0, // 0x01
  Warning = 1 << 1, // 0x02
  Stopped = 1 << 2, // 0x04
  ManualStop = 1 << 3, // 0x08
  Error = 1 << 4, // 0x10
  Maintenance = 1 << 5, // 0x20
  Regulation = 1 << 6, // 0x40
  Grid = 1 << 7, // 0x80
  Meteo = 1 << 8, // 0x100
  CommChecker = 1 << 9, // 0x200
  TsoRegulationRequest = 1 << 10, // 0x400
  Nocturne = 1 << 11, // 0x800
  NonCompliance = 1 << 12, // 0x1000
}
