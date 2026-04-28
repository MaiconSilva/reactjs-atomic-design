import { useEffect, useCallback } from 'react';
import { SectionCard } from './SectionCard';
import { FormField } from '../molecules/FormField';
import { SelectField } from '../molecules/SelectField';
import { RadioField } from '../molecules/RadioField';
import { ReadOnlyBase } from '../atoms/ReadOnlyBase';
import { Label } from '../atoms/Label';
import { formatCPF, calculateAge, formatDate } from '../../utils/formatters';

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

const sexoOptions = [
  { value: '', label: 'Não Informado' },
  { value: 'Masculino', label: 'Masculino' },
  { value: 'Feminino', label: 'Feminino' },
  { value: 'Outro', label: 'Outro' },
];

export interface PFData {
  nomeCompleto: string;
  apelido: string;
  cpf: string;
  rg: string;
  sexo: string;
  dataNascimento: string;
  idade: number;
  vencimentoCnh: string;
  profissao: string;
  cargo: string;
}

export interface CustomerFormPFProps {
  data: PFData;
  tipoPessoa: string;
  clienteDesde: string;
  classificacao: string;
  errors?: {
    nomeCompleto?: string;
    cpf?: string;
    rg?: string;
  };
  onChange: (field: keyof PFData, value: string | number) => void;
  onTipoPessoaChange: (value: string) => void;
  onClassificacaoChange: (value: string) => void;
}

export function CustomerFormPF({
  data,
  tipoPessoa,
  clienteDesde,
  classificacao,
  errors,
  onChange,
  onTipoPessoaChange,
  onClassificacaoChange,
}: CustomerFormPFProps) {
  useEffect(() => {
    if (data.dataNascimento) {
      const age = calculateAge(data.dataNascimento);
      if (age !== data.idade) {
        onChange('idade', age);
      }
    }
  }, [data.dataNascimento]);

  const handleCPFChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCPF(e.target.value);
    onChange('cpf', formatted);
  }, [onChange]);

  const handleTipoPessoaChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onTipoPessoaChange(e.target.value);
  }, [onTipoPessoaChange]);

  const handleClassificacaoChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    onClassificacaoChange(e.target.value);
  }, [onClassificacaoChange]);

  const handleNomeCompletoChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange('nomeCompleto', e.target.value);
  }, [onChange]);

  const handleApelidoChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange('apelido', e.target.value);
  }, [onChange]);

  const handleRGChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange('rg', e.target.value);
  }, [onChange]);

  const handleSexoChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange('sexo', e.target.value);
  }, [onChange]);

  const handleDataNascimentoChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange('dataNascimento', e.target.value);
  }, [onChange]);

  const handleVencimentoCnhChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange('vencimentoCnh', e.target.value);
  }, [onChange]);

  const handleProfissaoChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange('profissao', e.target.value);
  }, [onChange]);

  const handleCargoChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange('cargo', e.target.value);
  }, [onChange]);

  if (tipoPessoa !== 'pf') {
    return null;
  }

  return (
    <SectionCard 
      title="Dados Pessoa Física" 
      subtitle="Informações do cliente individual"
    >
      <div className="space-y-6">
        {/* Tipo de Pessoa & Meta */}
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

        {/* Identificação */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            label="Nome Completo"
            placeholder="Insira o nome completo"
            value={data.nomeCompleto}
            onChange={handleNomeCompletoChange}
            error={errors?.nomeCompleto}
          />
          <FormField
            label="Apelido"
            placeholder="Como prefere ser chamado"
            value={data.apelido}
            onChange={handleApelidoChange}
          />
        </div>

        {/* Documentos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <FormField
            label="CPF / Passaporte"
            placeholder="000.000.000-00"
            value={data.cpf}
            onChange={handleCPFChange}
            error={errors?.cpf}
          />
          <FormField
            label="RG"
            placeholder="Número do RG"
            value={data.rg}
            onChange={handleRGChange}
            error={errors?.rg}
          />
          <SelectField
            label="Sexo"
            options={sexoOptions}
            value={data.sexo}
            onChange={handleSexoChange}
          />
        </div>

        {/* Datas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <FormField
            label="Data de Nascimento"
            type="date"
            value={data.dataNascimento}
            onChange={handleDataNascimentoChange}
          />
          <div>
            <Label>Idade</Label>
            <ReadOnlyBase value={`${calculateAge(data.dataNascimento)} anos`} className="mt-1.5" />
          </div>
          <FormField
            label="Vencimento CNH"
            type="date"
            value={data.vencimentoCnh}
            onChange={handleVencimentoCnhChange}
          />
        </div>

        {/* Profissional */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            label="Profissão"
            placeholder="Área de atuação"
            value={data.profissao}
            onChange={handleProfissaoChange}
          />
          <FormField
            label="Cargo"
            placeholder="Função atual"
            value={data.cargo}
            onChange={handleCargoChange}
          />
        </div>
      </div>
    </SectionCard>
  );
}
