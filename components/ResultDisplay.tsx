
import React from 'react';
import { CalculationResult } from '../types';

interface ResultDisplayProps {
  result: CalculationResult;
}

const PowerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const WireIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);


const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  return (
    <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 text-center mb-6">계산 결과</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
          <div className="p-3 bg-blue-100 rounded-full">
            <PowerIcon />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">계산된 전력</p>
            <p className="text-2xl font-bold text-gray-900">
              {result.powerKw.toLocaleString()} <span className="text-lg font-normal">kW</span>
            </p>
          </div>
        </div>
        <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
          <div className="p-3 bg-green-100 rounded-full">
            <WireIcon />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">추천 전선 굵기</p>
            <p className="text-2xl font-bold text-gray-900">
              {result.wireSq > 0 ? `${result.wireSq.toLocaleString()} SQ` : 'N/A'} <span className="text-lg font-normal">(mm²)</span>
            </p>
          </div>
        </div>
      </div>
       {result.wireSq > 0 && <p className="text-xs text-center text-gray-500 mt-4">
            * 추천 전선 굵기는 일반적인 환경 기준이며, 실제 시공 환경에 따라 달라질 수 있으니 전문가와 상의하세요.
        </p>}
    </div>
  );
};

export default ResultDisplay;
