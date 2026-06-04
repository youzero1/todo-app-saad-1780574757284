import { useState } from 'react';
import { Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { Priority } from '@/types';
import clsx from 'clsx';

type AddTodoFormProps = {
  onAdd: (text: string, priority: Priority, category: string) => void;
};

const PRIORITY_OPTIONS: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'bg-green-100 text-green-700' },
  { value: 'medium', label: 'Medium', color: 'bg-amber-100 text-amber-700' },
  { value: 'high', label: 'High', color: 'bg-red-100 text-red-700' },
];

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState<string>('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<string>('');
  const [expanded, setExpanded] = useState<boolean>(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onAdd(text, priority, category);
    setText('');
    setCategory('');
    setPriority('medium');
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-5 overflow-hidden">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-3 px-4 py-3">
          <input
            type="text"
            value={text}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
            placeholder="Add a new task…"
            className="flex-1 text-gray-800 placeholder-gray-400 text-base outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="text-gray-400 hover:text-blue-500 transition-colors"
            aria-label="Toggle options"
          >
            {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
          <button
            type="submit"
            disabled={!text.trim()}
            className={clsx(
              'flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-semibold transition-all',
              text.trim()
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            )}
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>

        {expanded && (
          <div className="border-t border-gray-100 px-4 py-3 flex flex-wrap gap-3 items-center bg-gray-50">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-gray-500">Priority:</span>
              <div className="flex gap-1">
                {PRIORITY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setPriority(opt.value)}
                    className={clsx(
                      'px-3 py-1 rounded-lg text-xs font-semibold transition-all border-2',
                      priority === opt.value
                        ? opt.color + ' border-current'
                        : 'bg-white text-gray-400 border-transparent hover:border-gray-200'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-gray-500">Category:</span>
              <input
                type="text"
                value={category}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCategory(e.target.value)}
                placeholder="e.g. Work, Personal…"
                className="border border-gray-200 rounded-lg px-2 py-1 text-xs text-gray-700 outline-none focus:border-blue-400 bg-white w-36"
              />
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
