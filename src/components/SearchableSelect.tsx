'use client';

import Select, { ActionMeta, SingleValue } from 'react-select';

interface Option {
  value: string;
  label: string;
}

interface SearchableSelectProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  isSearchable?: boolean;
}

export default function SearchableSelect({
  options,
  value,
  onChange,
  placeholder = "Select an option...",
  className = "",
  isSearchable = true
}: SearchableSelectProps) {
  const selectedOption = options.find(opt => opt.value === value) || null;

  const handleChange = (
    newValue: SingleValue<Option>,
    _actionMeta: ActionMeta<Option>
  ) => {
    onChange(newValue ? newValue.value : '');
  };

  return (
    <div className={`custom-select-container ${className}`}>
      <Select
        options={options}
        value={selectedOption}
        onChange={handleChange}
        placeholder={placeholder}
        isSearchable={isSearchable}
        classNamePrefix="select"
      />
    </div>
  );
}
