
export enum Phase {
  Single = '단상',
  Three = '3상',
}

export interface CalculationResult {
  powerKw: number;
  wireSq: number;
}
