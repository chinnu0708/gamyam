import { Grid, List } from 'lucide-react';

interface ViewToggleProps {
  view: 'grid' | 'list';
  onViewChange: (view: 'grid' | 'list') => void;
}

export function ViewToggle({ view, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => onViewChange('grid')}
        className={`p-2 rounded-lg transition-colors ${
          view === 'grid'
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
        }`}
        title="Grid View"
      >
        <Grid className="w-5 h-5" />
      </button>
      <button
        onClick={() => onViewChange('list')}
        className={`p-2 rounded-lg transition-colors ${
          view === 'list'
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
        }`}
        title="List View"
      >
        <List className="w-5 h-5" />
      </button>
    </div>
  );
}
