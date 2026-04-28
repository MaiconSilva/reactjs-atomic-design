import { SectionCard } from './SectionCard';
import { FormField } from '../molecules/FormField';
import { SelectField } from '../molecules/SelectField';
import { RadioField } from '../molecules/RadioField';
import { Label } from '../atoms/Label';
import { Toggle } from '../atoms/Toggle';
import { Icon } from '../atoms/Icon';
import { Bell, Search } from 'lucide-react';

const origemOptions = [
  { value: '', label: 'Selecione uma opção' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'google', label: 'Google Search' },
  { value: 'indicacao', label: 'Indicação' },
  { value: 'outros', label: 'Outros' },
];

const relacaoFamiliarOptions = [
  { value: 'Pai', label: 'Pai' },
  { value: 'Mae', label: 'Mãe' },
  { value: 'Avo', label: 'Avô' },
  { value: 'AvoF', label: 'Avó' },
];

export interface MarketingData {
  origem: string;
  quemIndicou: string;
  relacaoFamiliar: string;
  aceitaSms: boolean;
  aceitaEmailMkt: boolean;
  aceitaWhatsapp: boolean;
}

export interface MarketingSectionProps {
  data: MarketingData;
  onChange: (field: keyof MarketingData, value: string | boolean) => void;
}

export function MarketingSection({ data, onChange }: MarketingSectionProps) {
  return (
    <div className="animate-slide-up">
      <SectionCard title="Marketing e Relacionamento" subtitle="Preferências de comunicação e origem">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <SelectField
                label="Como nos conheceu (Origem)"
                options={origemOptions}
                value={data.origem}
                onChange={(e) => onChange('origem', e.target.value)}
              />

              <div>
                <Label>Quem indicou?</Label>
                <div className="relative mt-1.5">
                  <Icon icon={Search} size="sm" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
                  <FormField
                    placeholder="Pesquisar cliente ou parceiro..."
                    value={data.quemIndicou}
                    onChange={(e) => onChange('quemIndicou', e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-structure-divider">
              <RadioField
                label="Relação familiar"
                options={relacaoFamiliarOptions}
                value={data.relacaoFamiliar}
                onChange={(e) => onChange('relacaoFamiliar', e.target.value)}
                name="relacaoFamiliar"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-surface-sunken border border-structure-border rounded-xl p-5">
              <div className="flex items-center gap-2 mb-5">
                <Icon icon={Bell} size="sm" className="text-accent-cobalt" />
                <h3 className="font-semibold text-sm text-ink">Configuração de Notificações</h3>
              </div>
              <div className="space-y-1">
                <Toggle
                  label="Aceita SMS?"
                  checked={data.aceitaSms}
                  onChange={(e) => onChange('aceitaSms', e.target.checked)}
                />
                <div className="border-b border-structure-border" />
                <Toggle
                  label="Aceita E-mail Mkt?"
                  checked={data.aceitaEmailMkt}
                  onChange={(e) => onChange('aceitaEmailMkt', e.target.checked)}
                />
                <div className="border-b border-structure-border" />
                <Toggle
                  label="Aceita WhatsApp?"
                  checked={data.aceitaWhatsapp}
                  onChange={(e) => onChange('aceitaWhatsapp', e.target.checked)}
                />
              </div>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
