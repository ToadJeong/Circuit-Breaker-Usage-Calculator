
import React from 'react';

interface InputFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  unit: string;
  icon: React.ReactNode;
}

const InputField: React.FC<InputFieldProps> = ({ id, label, value, onChange, unit, icon }) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="mt-1 relative rounded-md shadow-sm">
        <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
          {icon}
        </div>
        <input
          type="number"
          name={id}
          id={id}
          className="block w-full rounded-md border-gray-300 pl-10 pr-12 focus:border-brand-blue focus:ring-brand-blue sm:text-sm h-12"
          placeholder="0"
          value={value}
          onChange={onChange}
          min="0"
        />
        <div className="pointer-events-none absolute inset-y-0 right-0 pr-3 flex items-center">
          <span className="text-gray-500 sm:text-sm">{unit}</span>
        </div>
      </div>
    </div>
  );
};

export default InputField;
