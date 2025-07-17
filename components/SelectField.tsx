import { SelectHTMLAttributes } from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  value?: string;
  error?: string;
  placeholder?: string;
  divClass?: string;
  onChange?: any;
  isRequired?: boolean;
  children: React.ReactNode;
  hideLabel?: boolean;
};

export const SelectField = ({
  placeholder,
  divClass,
  value,
  error,
  label,
  onChange,
  isRequired,
  children,
  hideLabel,
}: SelectProps) => {
  return (
    <div className={`${divClass}`}>
      <div className="flex gap-x-2 items-center mb-2">
        <label className={`text-sm ${hideLabel && "opacity-0"}`}>
          {label}
          {isRequired && <sup className="text-red-500">*</sup>}
        </label>
      </div>
      <Select onValueChange={onChange} value={value}>
        <SelectTrigger
          className={`w-full bg-white min-h-12 rounded-[5px] border ${
            error ? "border-red-500" : "border-transparent"
          }`}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="w-full">
          <SelectGroup>
            <SelectLabel>{placeholder}</SelectLabel>
            {children}
          </SelectGroup>
        </SelectContent>
      </Select>
      {error && <p className="text-[12px] text-red-500 mt-[2px]">{error}</p>}
    </div>
  );
};
