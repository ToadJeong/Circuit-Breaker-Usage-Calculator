
import React from 'react';
import { Phase } from '../types';

interface PhaseSelectorProps {
  selectedPhase: Phase;
  onPhaseChange: (phase: Phase) => void;
}

const PhaseSelector: React.FC<PhaseSelectorProps> = ({ selectedPhase, onPhaseChange }) => {
  const baseClasses = "w-1/2 py-2.5 text-sm font-semibold text-center rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-colors duration-300";
  const activeClasses = "bg-brand-blue text-white shadow";
  const inactiveClasses = "bg-gray-200 text-gray-700 hover:bg-gray-300";

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">전원 종류</label>
      <div className="flex bg-gray-200 rounded-lg p-1">
        <button
          type="button"
          onClick={() => onPhaseChange(Phase.Single)}
          className={`${baseClasses} ${selectedPhase === Phase.Single ? activeClasses : inactiveClasses}`}
        >
          {Phase.Single}
        </button>
        <button
          type="button"
          onClick={() => onPhaseChange(Phase.Three)}
          className={`${baseClasses} ${selectedPhase === Phase.Three ? activeClasses : inactiveClasses}`}
        >
          {Phase.Three}
        </button>
      </div>
    </div>
  );
};

export default PhaseSelector;
