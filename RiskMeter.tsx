
import React from 'react';
import { RiskLevel } from '../types';

interface RiskMeterProps {
  level: RiskLevel;
  score: number;
}

const RiskMeter: React.FC<RiskMeterProps> = ({ level, score }) => {
  const getColor = () => {
    switch (level) {
      case RiskLevel.LOW: return 'bg-emerald-500';
      case RiskLevel.MODERATE: return 'bg-yellow-500';
      case RiskLevel.HIGH: return 'bg-orange-500';
      case RiskLevel.CRITICAL: return 'bg-red-600 animate-pulse';
      default: return 'bg-slate-400';
    }
  };

  const getTextColor = () => {
    switch (level) {
      case RiskLevel.LOW: return 'text-emerald-700';
      case RiskLevel.MODERATE: return 'text-yellow-700';
      case RiskLevel.HIGH: return 'text-orange-700';
      case RiskLevel.CRITICAL: return 'text-red-700';
      default: return 'text-slate-700';
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-24 overflow-hidden">
        {/* Semi-circle track */}
        <div className="absolute top-0 left-0 w-48 h-48 border-[12px] border-slate-200 rounded-full"></div>
        {/* Progress gauge */}
        <div 
          className={`absolute top-0 left-0 w-48 h-48 border-[12px] border-transparent rounded-full transition-all duration-1000 ease-out`}
          style={{ 
            borderColor: level === RiskLevel.LOW ? '#10b981' : level === RiskLevel.MODERATE ? '#f59e0b' : level === RiskLevel.HIGH ? '#f97316' : '#dc2626',
            clipPath: 'inset(0 0 50% 0)',
            transform: `rotate(${score * 1.8 - 90}deg)`
          }}
        ></div>
        <div className="absolute bottom-0 w-full text-center">
          <span className={`text-2xl font-black ${getTextColor()}`}>{level}</span>
        </div>
      </div>
      <p className="mt-2 text-xs text-slate-500 font-medium">Urgency Score: {score}/100</p>
    </div>
  );
};

export default RiskMeter;
