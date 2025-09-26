
import React from 'react';
import type { Variables } from '../types';

interface VariableSelectorProps {
  label: string;
  variableKey: keyof Variables;
  options: string[];
  value: string;
  onChange: (variableKey: keyof Variables, value: string) => void;
}

const VariableSelector: React.FC<VariableSelectorProps> = ({ label, variableKey, options, value, onChange }) => {
  
  const formattedLabel = label.charAt(0).toUpperCase() + label.slice(1);

  return (
    <div className="flex flex-col">
      <label htmlFor={variableKey} className="mb-2 text-sm font-medium text-text-secondary">
        {formattedLabel}
      </label>
      <select
        id={variableKey}
        name={variableKey}
        value={value}
        onChange={(e) => onChange(variableKey, e.target.value)}
        className="bg-base-300 border border-base-200 text-text-primary text-md rounded-lg focus:ring-brand-primary focus:border-brand-primary block w-full p-3 transition duration-150 ease-in-out"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option.charAt(0).toUpperCase() + option.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
};

export default VariableSelector;
