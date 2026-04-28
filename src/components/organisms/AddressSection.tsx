import { SectionCard } from './SectionCard';
import { FormField } from '../molecules/FormField';
import { SelectField } from '../molecules/SelectField';
import { CEPField } from '../molecules/CEPField';
import { Label } from '../atoms/Label';

const paisOptions = [
  { value: 'br', label: 'Brasil' },
  { value: 'us', label: 'Estados Unidos' },
  { value: 'pt', label: 'Portugal' },
];

export interface AddressData {
  cep: string;
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  estado: string;
  pais: string;
  referencia: string;
}

export interface AddressSectionProps {
  data: AddressData;
  errors?: {
    cep?: string;
    logradouro?: string;
    numero?: string;
    bairro?: string;
  };
  onChange: (field: keyof AddressData, value: string) => void;
  onCEPSearch?: () => void;
  isLoadingCEP?: boolean;
}

export function AddressSection({
  data,
  errors,
  onChange,
  onCEPSearch,
  isLoadingCEP,
}: AddressSectionProps) {
  return (
    <div className="animate-slide-up">
      <SectionCard title="Endereço" subtitle="Informações de localização">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-3">
            <CEPField
              value={data.cep}
              onChange={(e) => onChange('cep', e.target.value)}
              onSearch={onCEPSearch}
              isLoading={isLoadingCEP}
              error={errors?.cep}
            />
          </div>

          <div className="md:col-span-9" />

          <div className="md:col-span-6">
            <FormField
              label="Logradouro"
              value={data.logradouro}
              onChange={(e) => onChange('logradouro', e.target.value)}
              error={errors?.logradouro}
            />
          </div>

          <div className="md:col-span-2">
            <FormField
              label="Número"
              value={data.numero}
              onChange={(e) => onChange('numero', e.target.value)}
              error={errors?.numero}
            />
          </div>

          <div className="md:col-span-4">
            <FormField
              label="Complemento"
              placeholder="Apto, Sala, etc."
              value={data.complemento}
              onChange={(e) => onChange('complemento', e.target.value)}
            />
          </div>

          <div className="md:col-span-4">
            <FormField
              label="Bairro"
              value={data.bairro}
              onChange={(e) => onChange('bairro', e.target.value)}
              error={errors?.bairro}
            />
          </div>

          <div className="md:col-span-4">
            <FormField
              label="Cidade"
              value={data.cidade}
              onChange={(e) => onChange('cidade', e.target.value)}
              readOnly
              className="bg-surface-sunken cursor-not-allowed text-ink-muted"
            />
          </div>

          <div className="md:col-span-4">
            <FormField
              label="Estado"
              value={data.estado}
              onChange={(e) => onChange('estado', e.target.value)}
              readOnly
              className="bg-surface-sunken cursor-not-allowed text-ink-muted"
            />
          </div>

          <div className="md:col-span-4">
            <SelectField
              label="País"
              options={paisOptions}
              value={data.pais}
              onChange={(e) => onChange('pais', e.target.value)}
            />
          </div>

          <div className="md:col-span-12">
            <Label>Referência</Label>
            <textarea
              value={data.referencia}
              onChange={(e) => onChange('referencia', e.target.value)}
              rows={3}
              className="
                w-full px-3.5 py-3 mt-1.5
                bg-white
                border border-structure-border rounded-lg
                text-sm text-ink
                focus:outline-none focus:ring-2 focus:ring-accent-cobaltGlow
                transition-all duration-150 resize-y
              "
            />
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
