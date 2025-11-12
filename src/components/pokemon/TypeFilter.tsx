import { getTypeColor } from '@/utils/typeColors';

interface TypeFilterProps {
  types: string[];
  selectedType: string | null;
  onTypeSelect: (type: string | null) => void;
}

export const TypeFilter = ({ types, selectedType, onTypeSelect }: TypeFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      {selectedType && (
        <button
          onClick={() => onTypeSelect(null)}
          className="px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300 text-black font-medium cursor-pointer transition-colors"
        >
          Clear Filter
        </button>
      )}
      {types.map((type) => (
        <button
          key={type}
          onClick={() => onTypeSelect(type === selectedType ? null : type)}
          className={`px-4 py-2 rounded-full text-white font-medium cursor-pointer transition-opacity hover:opacity-90 ${
            type === selectedType ? 'ring-2 ring-white ring-opacity-50' : ''
          }`}
          style={{
            backgroundColor: getTypeColor(type, 'dark')
          }}
        >
          {type}
        </button>
      ))}
    </div>
  );
};