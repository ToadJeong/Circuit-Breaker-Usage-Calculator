import { Phase, CalculationResult } from '../types';
import { WIRE_GAUGE_TABLE } from '../constants';

export const calculatePowerAndWire = (phase: Phase, amps: number, volts: number): CalculationResult => {
  if (amps <= 0 || volts <= 0) {
    return { powerKw: 0, wireSq: 0 };
  }
  
  let powerInWatts: number;
  if (phase === Phase.Single) {
    powerInWatts = amps * volts;
  } else {
    // 3-phase calculation using √3 ≈ 1.73 as requested
    powerInWatts = amps * volts * 1.73;
  }

  const powerKw = parseFloat((powerInWatts / 1000).toFixed(2));

  // Find the smallest wire gauge that can handle the current based on new rules.
  let wireSq: number;
  
  if (amps > 0 && amps <= 20) {
      wireSq = 4;
  } else if (amps > 20 && amps <= 30) {
      wireSq = 6;
  } else if (amps > 30 && amps <= 50) {
      wireSq = 16;
  } else if (amps > 50 && amps <= 75) {
      wireSq = 35;
  } else if (amps > 75 && amps <= 100) {
      wireSq = 50;
  } else { // amps > 100 (101A and above)
    const recommendedWire = WIRE_GAUGE_TABLE.find(wire => wire.amps >= amps);
    
    let standardSq: number;
    if (recommendedWire) {
        standardSq = recommendedWire.sq;
    } else {
        // If current exceeds table, recommend the largest size available.
        standardSq = WIRE_GAUGE_TABLE[WIRE_GAUGE_TABLE.length - 1].sq;
    }
    
    // Per the new rule, for currents over 100A, the minimum is 50SQ.
    wireSq = Math.max(50, standardSq);
  }

  return { powerKw, wireSq };
};
