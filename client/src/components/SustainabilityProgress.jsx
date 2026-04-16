import React from 'react';

const SustainabilityProgress = ({ score }) => {
  return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-2">
        <span className="text-xs uppercase font-bold tracking-widest text-gray-600">Eco Score</span>
        <span className="text-lg font-bold">{score}/100</span>
      </div>
      <div className="w-full h-1 bg-gray-200">
        <div 
          className="h-full bg-black transition-all duration-1000 ease-out" 
          style={{ width: `${score}%` }}
        ></div>
      </div>
      <div className="flex justify-between text-[10px] uppercase tracking-wider text-gray-400 mt-2">
        <span>Standard</span>
        <span>Excellent</span>
      </div>
    </div>
  );
};

export default SustainabilityProgress;
