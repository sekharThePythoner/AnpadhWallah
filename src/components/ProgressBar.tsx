import React from 'react';

interface ProgressBarProps {
  completed: number;
  total: number;
  percentage?: number;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: 'purple' | 'orange' | 'emerald';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  completed,
  total,
  percentage: customPercentage,
  showText = true,
  size = 'md',
  color = 'purple'
}) => {
  const percentage = customPercentage !== undefined 
    ? customPercentage 
    : total > 0 ? Math.round((completed / total) * 100) : 0;

  const heightClass = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2';

  const colorGradient = color === 'orange'
    ? 'from-zinc-800 to-zinc-300'
    : color === 'emerald'
    ? 'from-emerald-500 to-teal-400'
    : 'from-zinc-900 to-zinc-700';

  return (
    <div className="w-full">
      {showText && (
        <div className="flex items-center justify-between text-xs font-semibold mb-1.5 text-gray-500">
          <span>{completed} / {total} Lectures Done</span>
          <span className="font-bold text-gray-700">{percentage}%</span>
        </div>
      )}
      <div className={`w-full bg-gray-100 rounded-full overflow-hidden ${heightClass}`}>
        <div
          className={`h-full bg-gradient-to-r ${colorGradient} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
        />
      </div>
    </div>
  );
};
