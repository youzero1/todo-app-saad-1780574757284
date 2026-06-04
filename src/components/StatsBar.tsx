import { ListTodo, CheckCircle2, Circle } from 'lucide-react';

type StatsBarProps = {
  activeCount: number;
  completedCount: number;
  total: number;
};

export default function StatsBar({ activeCount, completedCount, total }: StatsBarProps) {
  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col items-center">
        <ListTodo className="w-5 h-5 text-blue-500 mb-1" />
        <span className="text-2xl font-bold text-gray-800">{total}</span>
        <span className="text-xs text-gray-400 uppercase tracking-wide">Total</span>
      </div>
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col items-center">
        <Circle className="w-5 h-5 text-amber-500 mb-1" />
        <span className="text-2xl font-bold text-gray-800">{activeCount}</span>
        <span className="text-xs text-gray-400 uppercase tracking-wide">Active</span>
      </div>
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col items-center">
        <CheckCircle2 className="w-5 h-5 text-green-500 mb-1" />
        <span className="text-2xl font-bold text-gray-800">{completedCount}</span>
        <span className="text-xs text-gray-400 uppercase tracking-wide">Done</span>
      </div>
    </div>
  );
}
