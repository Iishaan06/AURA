import React from 'react';

export default function CircularProgress({ 
  value = 0, 
  size = 120, 
  strokeWidth = 8, 
  color = 'auto',
  label = '',
  labelSize = '32'
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  // Determine the color based on value
  const getColor = () => {
    if (color === 'auto') {
      if (value >= 70) return '#10b981'; // emerald
      if (value >= 50) return '#f59e0b'; // amber
      return '#ef4444'; // red
    }
    return color;
  };

  const strokeColor = getColor();

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          style={{ transform: 'rotate(-90deg)' }}
        >
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth={strokeWidth}
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 0.5s ease',
              filter: `drop-shadow(0 0 6px ${strokeColor}40)`,
            }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div style={{ fontSize: `${labelSize}px` }} className="font-bold text-white">
            {value}
          </div>
        </div>
      </div>
      {label && (
        <p className="text-xs text-slate-400 mt-2">{label}</p>
      )}
    </div>
  );
}