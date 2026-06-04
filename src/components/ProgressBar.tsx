export function ProgressBar({ 
  value, 
  max, 
  colorClass, 
  isActive 
}: { 
  value: number; 
  max: number; 
  colorClass: string;
  isActive: boolean;
}) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  return (
    <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden shadow-inner">
      <div
        className={`h-full ${isActive ? colorClass : 'bg-gray-300'} transition-all duration-700 ease-out`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
