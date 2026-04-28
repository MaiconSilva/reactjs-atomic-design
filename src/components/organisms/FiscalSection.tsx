import { SectionCard } from './SectionCard';
import { FormField } from '../molecules/FormField';
import { SelectField } from '../molecules/SelectField';
import { Toggle } from '../atoms/Toggle';

const tipoContribuinteOptions = [
  { value: 'Contribuinte', label: 'Contribuinte' },
  { value: 'Isento', label: 'Isento' },
  { value: 'Não contribuinte', label: 'Não contribuinte' },
];

export interface FiscalData {
  tipoContribuinte: string;
  emitirNotasFiscais: boolean;
  issRetido: boolean;
  consumidorFinal: boolean;
  inscricaoEstadual: string;
  inscricaoSuframa: string;
  produtorRural: boolean;
}

export interface FiscalSectionProps {
  data: FiscalData;
  tipoPessoa: string;
  onChange: (field: keyof FiscalData, value: string | boolean) => void;
}

export function FiscalSection({ data, tipoPessoa, onChange }: FiscalSectionProps) {
  return (
    <div className="space-y-6 animate-slide-up">
      <SectionCard title="Configurações Fiscais" subtitle="Parâmetros para emissão de documentos fiscais">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          <SelectField
            label="Tipo de contribuinte"
            options={tipoContribuinteOptions}
            value={data.tipoContribuinte}
            onChange={(e) => onChange('tipoContribuinte', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4 border-t border-structure-divider">
          <Toggle
            label="Emitir notas fiscais?"
            checked={data.emitirNotasFiscais}
            onChange={(e) => onChange('emitirNotasFiscais', e.target.checked)}
          />
          <Toggle
            label="ISS Retido na fonte?"
            checked={data.issRetido}
            onChange={(e) => onChange('issRetido', e.target.checked)}
          />
          <Toggle
            label="Consumidor Final?"
            checked={data.consumidorFinal}
            onChange={(e) => onChange('consumidorFinal', e.target.checked)}
          />
        </div>
      </SectionCard>

      {tipoPessoa === 'pj' && (
        <SectionCard title="Dados específicos PJ" subtitle="Informações para pessoa jurídica">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            <FormField
              label="Inscrição Estadual"
              value={data.inscricaoEstadual}
              onChange={(e) => onChange('inscricaoEstadual', e.target.value)}
            />
            <FormField
              label="Inscrição Suframa"
              value={data.inscricaoSuframa}
              onChange={(e) => onChange('inscricaoSuframa', e.target.value)}
            />
          </div>

          <div className="pt-4 border-t border-structure-divider">
            <Toggle
              label="Produtor Rural?"
              checked={data.produtorRural}
              onChange={(e) => onChange('produtorRural', e.target.checked)}
            />
          </div>
        </SectionCard>
      )}
    </div>
  );
}
