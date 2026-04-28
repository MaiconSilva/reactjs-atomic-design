import { Button } from '../atoms/Button';
import { PhoneField } from '../molecules/PhoneField';
import { EmailField } from '../molecules/EmailField';
import { Icon } from '../atoms/Icon';
import { Plus, Phone as PhoneIcon, Mail } from 'lucide-react';
import type { Phone, Email } from '../../types/customer';

export interface ContactListProps {
  phones: Phone[];
  emails: Email[];
  onAddPhone: () => void;
  onUpdatePhone: (id: string, value: string) => void;
  onUpdatePhoneWhatsapp: (id: string, isWhatsapp: boolean) => void;
  onDeletePhone: (id: string) => void;
  onAddEmail: () => void;
  onUpdateEmail: (id: string, value: string) => void;
  onDeleteEmail: (id: string) => void;
}

export function ContactList({
  phones,
  emails,
  onAddPhone,
  onUpdatePhone,
  onUpdatePhoneWhatsapp,
  onDeletePhone,
  onAddEmail,
  onUpdateEmail,
  onDeleteEmail,
}: ContactListProps) {
  return (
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
  );
}
