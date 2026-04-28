import { SectionCard } from './SectionCard';
import { FormField } from '../molecules/FormField';
import { SelectField } from '../molecules/SelectField';
import { ReadOnlyBase } from '../atoms/ReadOnlyBase';
import { Label } from '../atoms/Label';
import { Button } from '../atoms/Button';
import { PhoneField } from '../molecules/PhoneField';
import { EmailField } from '../molecules/EmailField';
import { Plus, Phone as PhoneIcon, Mail } from 'lucide-react';
import { Icon } from '../atoms/Icon';
import { formatCPF, calculateAge } from '../../utils/formatters';
import type { Phone, Email } from '../../types/customer';

const sexoOptions = [
  { value: '', label: 'Selecione' },
  { value: 'Masculino', label: 'Masculino' },
  { value: 'Feminino', label: 'Feminino' },
  { value: 'Outro', label: 'Outro' },
];

export interface ResponsavelData {
  cpf: string;
  rg: string;
  nomeCompleto: string;
  apelido: string;
  dataNascimento: string;
  idade: number;
  sexo: string;
  cargo: string;
  profissao: string;
  vencimentoCnh: string;
}

export interface ContactSectionProps {
  responsavel: ResponsavelData;
  phones: Phone[];
  emails: Email[];
  errors?: {
    cpf?: string;
    rg?: string;
    nomeCompleto?: string;
  };
  onResponsavelChange: (field: keyof ResponsavelData, value: string | number) => void;
  onAddPhone: () => void;
  onUpdatePhone: (id: string, value: string) => void;
  onUpdatePhoneWhatsapp: (id: string, isWhatsapp: boolean) => void;
  onDeletePhone: (id: string) => void;
  onAddEmail: () => void;
  onUpdateEmail: (id: string, value: string) => void;
  onDeleteEmail: (id: string) => void;
}

export function ContactSection({
  responsavel,
  phones,
  emails,
  errors,
  onResponsavelChange,
  onAddPhone,
  onUpdatePhone,
  onUpdatePhoneWhatsapp,
  onDeletePhone,
  onAddEmail,
  onUpdateEmail,
  onDeleteEmail,
}: ContactSectionProps) {
  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCPF(e.target.value);
    onResponsavelChange('cpf', formatted);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <SectionCard title="Dados do Responsável" subtitle="Informações do representante legal">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-3">
            <FormField
              label="CPF"
              placeholder="000.000.000-00"
              value={responsavel.cpf}
              onChange={handleCPFChange}
              error={errors?.cpf}
            />
          </div>

          <div className="md:col-span-3">
            <FormField
              label="RG"
              placeholder="00.000.000-0"
              value={responsavel.rg}
              onChange={(e) => onResponsavelChange('rg', e.target.value)}
              error={errors?.rg}
            />
          </div>

          <div className="md:col-span-6">
            <FormField
              label="Nome Completo"
              placeholder="Digite o nome completo"
              value={responsavel.nomeCompleto}
              onChange={(e) => onResponsavelChange('nomeCompleto', e.target.value)}
              error={errors?.nomeCompleto}
            />
          </div>

          <div className="md:col-span-4">
            <FormField
              label="Apelido"
              placeholder="Apelido ou nome social"
              value={responsavel.apelido}
              onChange={(e) => onResponsavelChange('apelido', e.target.value)}
            />
          </div>

          <div className="md:col-span-3">
            <FormField
              label="Data de Nascimento"
              type="date"
              value={responsavel.dataNascimento}
              onChange={(e) => onResponsavelChange('dataNascimento', e.target.value)}
            />
          </div>

          <div className="md:col-span-2">
            <Label>Idade</Label>
            <ReadOnlyBase value={`${calculateAge(responsavel.dataNascimento)} anos`} className="mt-1.5" />
          </div>

          <div className="md:col-span-3">
            <SelectField
              label="Sexo"
              options={sexoOptions}
              value={responsavel.sexo}
              onChange={(e) => onResponsavelChange('sexo', e.target.value)}
            />
          </div>

          <div className="md:col-span-4">
            <FormField
              label="Cargo"
              placeholder="Ex: Diretor, Sócio"
              value={responsavel.cargo}
              onChange={(e) => onResponsavelChange('cargo', e.target.value)}
            />
          </div>

          <div className="md:col-span-5">
            <FormField
              label="Profissão"
              placeholder="Ex: Engenheiro, Advogado"
              value={responsavel.profissao}
              onChange={(e) => onResponsavelChange('profissao', e.target.value)}
            />
          </div>

          <div className="md:col-span-3">
            <FormField
              label="Vencimento CNH"
              type="date"
              value={responsavel.vencimentoCnh}
              onChange={(e) => onResponsavelChange('vencimentoCnh', e.target.value)}
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Contatos" subtitle="Telefones e e-mails para comunicação">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-ink">
              <Icon icon={PhoneIcon} size="sm" className="text-accent-cobalt" />
              <h3 className="font-semibold text-sm">Telefones</h3>
            </div>
            <div className="space-y-3">
              {phones.map((phone: Phone) => (
                <PhoneField
                  key={phone.id}
                  id={phone.id}
                  value={phone.number}
                  isWhatsapp={phone.isWhatsapp}
                  onChange={onUpdatePhone}
                  onWhatsappChange={onUpdatePhoneWhatsapp}
                  onDelete={onDeletePhone}
                />
              ))}
            </div>
            <Button
              variant="secondary"
              onClick={onAddPhone}
              className="self-start"
            >
              <Icon icon={Plus} size="sm" />
              Adicionar Telefone
            </Button>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-ink">
              <Icon icon={Mail} size="sm" className="text-accent-cobalt" />
              <h3 className="font-semibold text-sm">E-mails</h3>
            </div>
            <div className="space-y-3">
              {emails.map((email: Email) => (
                <EmailField
                  key={email.id}
                  id={email.id}
                  value={email.address}
                  onChange={onUpdateEmail}
                  onDelete={onDeleteEmail}
                />
              ))}
            </div>
            <Button
              variant="secondary"
              onClick={onAddEmail}
              className="self-start"
            >
              <Icon icon={Plus} size="sm" />
              Adicionar E-mail
            </Button>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
