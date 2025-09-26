
import React from 'react';
import type { Variables, VariableOptions } from '../types';
import VariableSelector from './VariableSelector';

interface ControlsPanelProps {
  variables: Variables;
  variableOptions: VariableOptions;
  onVariableChange: (variable: Exclude<keyof Variables, 'desired_expression'>, value: string) => void;
  onExpressionChange: (expression: string, checked: boolean) => void;
  onGenerate: () => void;
  isLoading: boolean;
  currentPrompt: string;
}

const ControlsPanel: React.FC<ControlsPanelProps> = ({
  variables,
  variableOptions,
  onVariableChange,
  onExpressionChange,
  onGenerate,
  isLoading,
  currentPrompt,
}) => {
  const singleSelectKeys = (Object.keys(variableOptions) as Array<keyof Variables>).filter(
    key => key !== 'desired_expression'
  ) as Array<Exclude<keyof Variables, 'desired_expression'>>;


  return (
    <div className="w-full lg:w-1/2 p-6 bg-base-200 rounded-2xl shadow-lg border-2 border-base-300">
      <h2 className="text-2xl font-bold mb-6 text-text-primary border-b border-base-300 pb-4">Customize Your Headshot</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {singleSelectKeys.map((key) => (
          <VariableSelector
            key={key}
            label={key}
            variableKey={key}
            options={variableOptions[key]}
            value={variables[key]}
            onChange={onVariableChange as any}
          />
        ))}
      </div>
      
      <div className="mt-6">
        <label className="text-sm font-medium text-text-secondary">
          Desired Expression(s)
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3">
          {variableOptions.desired_expression.map((option) => (
            <label key={option} className="flex items-center space-x-2 bg-base-300 p-3 rounded-lg cursor-pointer hover:bg-base-100 has-[:checked]:ring-2 has-[:checked]:ring-brand-primary transition-all duration-150">
              <input
                type="checkbox"
                value={option}
                checked={variables.desired_expression.includes(option)}
                onChange={(e) => onExpressionChange(option, e.target.checked)}
                className="form-checkbox h-5 w-5 rounded text-brand-primary bg-base-100 border-base-200 focus:ring-brand-primary focus:ring-offset-0"
              />
              <span className="text-sm text-text-primary">
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </span>
            </label>
          ))}
        </div>
      </div>
      
      <div className="mt-8 pt-6 border-t border-base-300">
        <h3 className="text-sm font-medium text-text-secondary mb-2">Generated Prompt Template</h3>
        <p className="text-sm bg-base-300 p-3 rounded-lg text-text-secondary font-mono break-words">
          {currentPrompt}
        </p>
      </div>

      <div className="mt-8">
        <button
          onClick={onGenerate}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-brand-primary/50 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
             `Generate Image${variables.desired_expression.length > 1 ? 's' : ''}`
          )}
        </button>
      </div>
    </div>
  );
};

export default ControlsPanel;
