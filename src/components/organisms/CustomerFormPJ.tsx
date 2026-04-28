import { useEffect, useCallback } from 'react';
import { SectionCard } from './SectionCard';
import { FormField } from '../molecules/FormField';
import { SelectField } from '../molecules/SelectField';
import { RadioField } from '../molecules/RadioField';
import { ReadOnlyBase } from '../atoms/ReadOnlyBase';
import { Label } from '../atoms/Label';
import { formatCNPJ, calculateCompanyAge, formatDate } from '../../utils/formatters';

const tipoPessoaOptions = [
  { value: 'pf', label: 'PF / Estrangeiro' },
  { value: 'pj', label: 'PJ' },
];

const classificacaoOptions = [
  { value: 'Varejo', label: 'Varejo' },
  { value: 'Atacado', label: 'Atacado' },
  { value: 'Parceiro', label: 'Parceiro' },
  { value: 'Frota', label: 'Frota' },
];

export interface PJData {
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  inscricaoEstadual: string;
  dataAbertura: string;
  idadeEmpresa: number;
  segmento: string;
}

export interface CustomerFormPJProps {
  data: PJData;
  tipoPessoa: string;
  clienteDesde: string;
  classificacao: string;
  errors?: {
    razaoSocial?: string;
    cnpj?: string;
  };
  onChange: (field: keyof PJData, value: string | number) => void;
  onTipoPessoaChange: (value: string) => void;
  onClassificacaoChange: (value: string) => void;
}

export function CustomerFormPJ({
  data,
  tipoPessoa,
  clienteDesde,
  classificacao,
  errors,
  onChange,
  onTipoPessoaChange,
  onClassificacaoChange,
}: CustomerFormPJProps) {
  useEffect(() => {
    if (data.dataAbertura) {
      const age = calculateCompanyAge(data.dataAbertura);
      if (age !== data.idadeEmpresa) {
        onChange('idadeEmpresa', age);
      }
    }
  }, [data.dataAbertura]);

  const handleCNPJChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCNPJ(e.target.value);
    onChange('cnpj', formatted);
  }, [onChange]);

  const handleTipoPessoaChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onTipoPessoaChange(e.target.value);
  }, [onTipoPessoaChange]);

  const handleClassificacaoChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    onClassificacaoChange(e.target.value);
  }, [onClassificacaoChange]);

  const handleRazaoSocialChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange('razaoSocial', e.target.value);
  }, [onChange]);

  const handleNomeFantasiaChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange('nomeFantasia', e.target.value);
  }, [onChange]);

  const handleInscricaoEstadualChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange('inscricaoEstadual', e.target.value);
  }, [onChange]);

  const handleDataAberturaChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange('dataAbertura', e.target.value);
  }, [onChange]);

  const handleSegmentoChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange('segmento', e.target.value);
  }, [onChange]);

  if (tipoPessoa !== 'pj') {
    return null;
  }

  return (
    <SectionCard 
      title="Dados Pessoa Jurídica" 
      subtitle="Informações da empresa"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pb-6 border-b border-structure-divider">
          <RadioField
            label="Tipo de Pessoa"
            options={tipoPessoaOptions}
            value={tipoPessoa}
            onChange={handleTipoPessoaChange}
            name="tipoPessoa"
          />

          <div>
            <Label>Cliente desde</Label>
            <ReadOnlyBase value={formatDate(clienteDesde)} className="mt-1.5" />
          </div>

          <SelectField
            label="Classificação"
            options={classificacaoOptions}
            value={classificacao}
            onChange={handleClassificacaoChange}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <FormField
              label="Razão Social"
              placeholder="Razão Social completa"
              value={data.razaoSocial}
              onChange={handleRazaoSocialChange}
              error={errors?.razaoSocial}
            />
          </div>

          <FormField
            label="Nome Fantasia"
            placeholder="Nome Fantasia"
            value={data.nomeFantasia}
            onChange={handleNomeFantasiaChange}
          />

          <FormField
            label="CNPJ"
            placeholder="00.000.000/0000-00"
            value={data.cnpj}
            onChange={handleCNPJChange}
            error={errors?.cnpj}
          />

          <FormField
            label="Inscrição Estadual"
            placeholder="000.000.000.000"
            value={data.inscricaoEstadual}
            onChange={handleInscricaoEstadualChange}
          />

          <FormField
            label="Data de Abertura"
            type="date"
            value={data.dataAbertura}
            onChange={handleDataAberturaChange}
          />

          <div>
            <Label>Idade da Empresa</Label>
            <ReadOnlyBase value={`${calculateCompanyAge(data.dataAbertura)} anos`} className="mt-1.5" />
          </div>

          <div className="md:col-span-2">
            <FormField
              label="Segmento da Empresa"
              placeholder="Área de atuação"
              value={data.segmento}
              onChange={handleSegmentoChange}
            />
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
