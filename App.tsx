import React, { useState, useCallback, useEffect } from 'react';
import { Phase, CalculationResult } from './types';
import { calculatePowerAndWire } from './services/calculationService';
import PhaseSelector from './components/PhaseSelector';
import InputField from './components/InputField';
import ResultDisplay from './components/ResultDisplay';

const AmpsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const VoltsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
);

const SinglePhaseBreaker = () => (
  <svg viewBox="0 0 40 100" className="w-12 h-40 mx-auto" aria-label="단상 차단기 아이콘">
    {/* Main Body */}
    <rect x="5" y="5" width="30" height="90" rx="3" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1"/>
    {/* Indent area for switch */}
    <rect x="8" y="30" width="24" height="40" rx="2" fill="#D1D5DB"/>
    {/* Switch */}
    <g>
      <rect x="12" y="35" width="16" height="25" rx="2" fill="#1F2937" stroke="#4B5563" strokeWidth="0.5"/>
      <rect x="18" y="38" width="4" height="4" fill="#34D399" /> {/* Green for ON */}
      <line x1="14" y1="53" x2="26" y2="53" stroke="#6B7280" strokeWidth="1"/>
      <line x1="14" y1="56" x2="26" y2="56" stroke="#6B7280" strokeWidth="1"/>
    </g>
    {/* Top Terminal */}
    <circle cx="20" cy="15" r="5" fill="#D1D5DB"/>
    <circle cx="20" cy="15" r="4" fill="#F9FAFB"/>
    <path d="M 18 15 L 22 15 M 20 13 L 20 17" stroke="#6B7280" strokeWidth="1" strokeLinecap="round"/>
    {/* Bottom Terminal */}
    <circle cx="20" cy="85" r="5" fill="#D1D5DB"/>
    <circle cx="20" cy="85" r="4" fill="#F9FAFB"/>
    <path d="M 18 85 L 22 85 M 20 83 L 20 87" stroke="#6B7280" strokeWidth="1" strokeLinecap="round"/>
    {/* Label */}
    <text x="20" y="25" fontFamily="sans-serif" fontSize="4" textAnchor="middle" fill="#4B5563">C20</text>
  </svg>
);

const ThreePhaseBreaker = () => (
    <svg viewBox="0 0 100 100" className="w-36 h-40 mx-auto" aria-label="3상 차단기 아이콘">
    {/* Breaker 1 */}
    <g>
      <rect x="5" y="5" width="30" height="90" rx="3" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1"/>
      <rect x="8" y="30" width="24" height="40" rx="2" fill="#D1D5DB"/>
      <circle cx="20" cy="15" r="5" fill="#D1D5DB"/><circle cx="20" cy="15" r="4" fill="#F9FAFB"/><path d="M 18 15 L 22 15 M 20 13 L 20 17" stroke="#6B7280" strokeWidth="1" strokeLinecap="round"/>
      <circle cx="20" cy="85" r="5" fill="#D1D5DB"/><circle cx="20" cy="85" r="4" fill="#F9FAFB"/><path d="M 18 85 L 22 85 M 20 83 L 20 87" stroke="#6B7280" strokeWidth="1" strokeLinecap="round"/>
      <text x="20" y="25" fontFamily="sans-serif" fontSize="4" textAnchor="middle" fill="#4B5563">C32</text>
    </g>
    {/* Breaker 2 */}
    <g transform="translate(30, 0)">
      <rect x="5" y="5" width="30" height="90" rx="3" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1"/>
      <rect x="8" y="30" width="24" height="40" rx="2" fill="#D1D5DB"/>
      <circle cx="20" cy="15" r="5" fill="#D1D5DB"/><circle cx="20" cy="15" r="4" fill="#F9FAFB"/><path d="M 18 15 L 22 15 M 20 13 L 20 17" stroke="#6B7280" strokeWidth="1" strokeLinecap="round"/>
      <circle cx="20" cy="85" r="5" fill="#D1D5DB"/><circle cx="20" cy="85" r="4" fill="#F9FAFB"/><path d="M 18 85 L 22 85 M 20 83 L 20 87" stroke="#6B7280" strokeWidth="1" strokeLinecap="round"/>
    </g>
    {/* Breaker 3 */}
    <g transform="translate(60, 0)">
      <rect x="5" y="5" width="30" height="90" rx="3" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1"/>
      <rect x="8" y="30" width="24" height="40" rx="2" fill="#D1D5DB"/>
      <circle cx="20" cy="15" r="5" fill="#D1D5DB"/><circle cx="20" cy="15" r="4" fill="#F9FAFB"/><path d="M 18 15 L 22 15 M 20 13 L 20 17" stroke="#6B7280" strokeWidth="1" strokeLinecap="round"/>
      <circle cx="20" cy="85" r="5" fill="#D1D5DB"/><circle cx="20" cy="85" r="4" fill="#F9FAFB"/><path d="M 18 85 L 22 85 M 20 83 L 20 87" stroke="#6B7280" strokeWidth="1" strokeLinecap="round"/>
    </g>
    {/* Ganged Switch */}
    <g>
      <rect x="12" y="35" width="76" height="25" rx="2" fill="#1F2937" stroke="#4B5563" strokeWidth="0.5"/>
      <rect x="48" y="38" width="4" height="4" fill="#34D399" /> {/* Green for ON */}
      <line x1="18" y1="53" x2="82" y2="53" stroke="#6B7280" strokeWidth="1"/>
      <line x1="18" y1="56" x2="82" y2="56" stroke="#6B7280" strokeWidth="1"/>
    </g>
  </svg>
);


const App: React.FC = () => {
  const [phase, setPhase] = useState<Phase>(Phase.Single);
  const [amps, setAmps] = useState<string>('');
  const [volts, setVolts] = useState<string>('220');
  const [result, setResult] = useState<CalculationResult | null>(null);
  
  const handlePhaseChange = (newPhase: Phase) => {
    setPhase(newPhase);
    if (newPhase === Phase.Single) {
      setVolts('220');
    } else {
      setVolts('380');
    }
    setResult(null); 
  };

  useEffect(() => {
    const ampsNum = parseFloat(amps);
    const voltsNum = parseFloat(volts);
    if (!isNaN(ampsNum) && !isNaN(voltsNum) && ampsNum > 0 && voltsNum > 0) {
      const calculation = calculatePowerAndWire(phase, ampsNum, voltsNum);
      setResult(calculation);
    } else {
      setResult(null);
    }
  }, [amps, volts, phase]);

  const handleReset = useCallback(() => {
    setAmps('');
    setVolts('220');
    setResult(null);
    setPhase(Phase.Single);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">차단기 사용량 계산기</h1>
            <p className="text-gray-500 mt-2">차단기 용량에 맞는 전력과 전선 굵기를 계산합니다.</p>
          </div>

          <div className="relative h-44 mb-4 flex items-center justify-center">
             <div key={phase} className="animate-fade-in">
                {phase === Phase.Single ? <SinglePhaseBreaker /> : <ThreePhaseBreaker />}
            </div>
          </div>

          <div className="space-y-6">
            <PhaseSelector selectedPhase={phase} onPhaseChange={handlePhaseChange} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                id="amps"
                label="전류"
                value={amps}
                onChange={(e) => setAmps(e.target.value)}
                unit="A"
                icon={<AmpsIcon />}
              />
              <InputField
                id="volts"
                label="전압"
                value={volts}
                onChange={(e) => setVolts(e.target.value)}
                unit="V"
                icon={<VoltsIcon />}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out"
              >
                초기화
              </button>
            </div>
          </div>

          {result && (
            <div className="mt-6 animate-fade-in">
                <ResultDisplay result={result} />
            </div>
          )}
        </div>
        <footer className="text-center mt-6 space-y-2">
            <p className="text-sm text-gray-500">안전과 편의를 위해 설계되었습니다.</p>
            <p className="text-xs text-gray-500">
                추천 전선 굵기 기준 출처: <a href="https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000216782" target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:underline">한국전기설비규정 (KEC)</a>
            </p>
        </footer>
      </div>
      <style>{`
        @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;