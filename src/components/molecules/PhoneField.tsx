import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { formatPhone } from '../../utils/formatters';
import { Label } from '../atoms/Label';
import { InputBase } from '../atoms/InputBase';
import { Icon } from '../atoms/Icon';

export interface PhoneFieldProps {
  id: string;
  value: string;
  isWhatsapp: boolean;
  onChange: (id: string, value: string) => void;
  onWhatsappChange: (id: string, isWhatsapp: boolean) => void;
  onDelete: (id: string) => void;
}

export function PhoneField({
  id,
  value,
  isWhatsapp,
  onChange,
  onWhatsappChange,
  onDelete,
}: PhoneFieldProps) {
  const [displayValue, setDisplayValue] = useState(formatPhone(value));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setDisplayValue(formatted);
    onChange(id, formatted);
  };

  return (
    <div className="flex items-end gap-3 bg-brand-white rounded-lg p-3 border border-brand-slate shadow-sm shadow-brand-dark/5">
      <div className="flex-grow flex flex-col gap-1.5">
        <Label>Número</Label>
        <InputBase
          type="tel"
          value={displayValue}
          onChange={handleChange}
          placeholder="(00) 00000-0000"
          className="font-mono"
        />
      </div>
      <div className="flex flex-col gap-1.5 items-center justify-end pb-2">
        <Label>É Whats?</Label>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={isWhatsapp}
            onChange={(e) => onWhatsappChange(id, e.target.checked)}
            className="sr-only peer"
          />
          <div
            className="
              w-10 h-5 bg-brand-sky/50 rounded-full
              border border-brand-slate
              peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-brand-slate/30
              transition-all duration-200
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:rounded-full after:h-4 after:w-4
              after:shadow-sm
              after:transition-all after:duration-200
              peer-checked:after:translate-x-5
              peer-checked:bg-brand-slate peer-checked:border-brand-slate
            "
          />
        </label>
      </div>
      <button
        type="button"
        onClick={() => onDelete(id)}
        className="
          h-11 w-11 flex items-center justify-center rounded-lg
          text-text-muted hover:text-status-danger
          hover:bg-status-danger/10
          transition-all duration-150
        "
      >
        <Icon icon={Trash2} size="sm" />
      </button>
    </div>
  );
}
