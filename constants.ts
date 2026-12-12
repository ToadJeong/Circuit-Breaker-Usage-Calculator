
interface WireGauge {
  sq: number;
  amps: number;
}

// Based on Korean Electrical Utility Law (저압 옥내배선의 허용전류)
// for PVC insulated cables in conduit.
export const WIRE_GAUGE_TABLE: WireGauge[] = [
  { sq: 1.5, amps: 19 },
  { sq: 2.5, amps: 27 },
  { sq: 4, amps: 36 },
  { sq: 6, amps: 47 },
  { sq: 10, amps: 66 },
  { sq: 16, amps: 88 },
  { sq: 25, amps: 119 },
  { sq: 35, amps: 147 },
  { sq: 50, amps: 182 },
  { sq: 70, amps: 229 },
  { sq: 95, amps: 275 },
  { sq: 120, amps: 316 },
  { sq: 150, amps: 361 },
  { sq: 185, amps: 410 },
  { sq: 240, amps: 489 },
  { sq: 300, amps: 562 },
];
