// fe/src/components/EnergyView.tsx

interface EnergyViewProps {
  currentEnergyLevel?: number;
  onUpdateEnergy: (energyLevel: number) => void;
}

const energyLevels = [
  { label: 'Very low', value: 1 },
  { label: 'Low', value: 2 },
  { label: 'Moderate', value: 3 },
  { label: 'High', value: 4 },
  { label: 'Very high', value: 5 }
];

export default function EnergyView({ currentEnergyLevel, onUpdateEnergy }: EnergyViewProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white text-center">
        How is your energy level?
      </h2>
      <p className="text-white text-opacity-80 text-center text-sm">
        A quick check-in for your morning.
      </p>

      <div className="space-y-4">
        {energyLevels.map(({ label, value }) => (
          <button
            key={label}
            onClick={() => onUpdateEnergy(value)}
            className="w-full flex items-center space-x-4 p-4 rounded-xl bg-white bg-opacity-5 hover:bg-opacity-10 transition-all"
            aria-label={`Set energy level to ${label}`}
          >
            <div className={`w-6 h-6 rounded-full border-2 border-white transition-all flex items-center justify-center ${currentEnergyLevel === value ? 'bg-white' : ''
              }`}>
              {currentEnergyLevel === value && (
                <div className="w-2.5 h-2.5 bg-purple-700 rounded-full"></div>
              )}
            </div>
            <span className="text-white text-lg">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}