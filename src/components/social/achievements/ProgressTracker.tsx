import React from 'react';

const goals = [
  { label: 'Proposals reviewed', current: 0, target: 10 },
  { label: 'Votes cast', current: 0, target: 5 },
  { label: 'Projects supported', current: 0, target: 3 },
];

export default function ProgressTracker() {
  return (
    <div className="space-y-4">
      {goals.map((g) => (
        <div key={g.label}>
          <div className="flex justify-between text-sm text-gray-700 mb-1">
            <span>{g.label}</span>
            <span>{g.current}/{g.target}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${(g.current / g.target) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
