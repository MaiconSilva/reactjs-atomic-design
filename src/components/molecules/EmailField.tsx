import { Trash2 } from 'lucide-react';
import { Label } from '../atoms/Label';
import { InputBase } from '../atoms/InputBase';
import { Icon } from '../atoms/Icon';

export interface EmailFieldProps {
  id: string;
  value: string;
  onChange: (id: string, value: string) => void;
  onDelete: (id: string) => void;
}

export function EmailField({ id, value, onChange, onDelete }: EmailFieldProps) {
  return (
    <div className="flex items-end gap-3 bg-brand-white rounded-lg p-3 border border-brand-slate shadow-sm shadow-brand-dark/5">
      <div className="flex-grow flex flex-col gap-1.5">
        <Label>E-mail</Label>
        <InputBase
          type="email"
          value={value}
          onChange={(e) => onChange(id, e.target.value)}
          placeholder="exemplo@email.com"
        />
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
