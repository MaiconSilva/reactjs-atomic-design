import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, ArrowLeft, X, Save } from 'lucide-react';
import { PageHeader } from '../../components/organisms';
import { Button } from '../../components/atoms/Button';
import { FormField } from '../../components/molecules/FormField';
import { SelectField } from '../../components/molecules/SelectField';
import { CEPField } from '../../components/molecules/CEPField';
import { InputBase } from '../../components/atoms/InputBase';
import { fetchAddressByCEP } from '../../services/cepService';

// Types
interface Phone {
  id: string;
  number: string;
  isWhatsapp: boolean;
}

interface Address {
  cep: string;
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  estado: string;
}

interface CustomerFormData {
  tipoPessoa: 'pf' | 'pj';
  nome: string;
  documento: string;
  email: string;
  phone: Phone;
  address: Address;
  status: 'ativo' | 'inativo';
  observacoes: string;
}

const initialFormData: CustomerFormData = {
  tipoPessoa: 'pf',
  nome: '',
  documento: '',
  email: '',
  phone: {
    id: '1',
    number: '',
    isWhatsapp: false,
  },
  address: {
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',
  },
  status: 'ativo',
  observacoes: '',
};

export function CustomerForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CustomerFormData>(initialFormData);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingCEP, setIsLoadingCEP] = useState(false);
  type FormErrors = Partial<Record<keyof CustomerFormData, string>> & {
    cep?: string;
  };
  const [errors, setErrors] = useState<FormErrors>({});

  const updateField = useCallback(<K extends keyof CustomerFormData>(
    field: K,
    value: CustomerFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when field is updated
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }, [errors]);

  const updateAddress = useCallback((field: keyof Address, value: string) => {
    setFormData((prev) => ({
      ...prev,
      address: { ...prev.address, [field]: value },
    }));
  }, []);

  const updatePhone = useCallback((field: keyof Phone, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      phone: { ...prev.phone, [field]: value },
    }));
  }, []);

  const handleCEPSearch = useCallback(async (cepValue?: string) => {
    const cep = cepValue || formData.address.cep;
    const cleanCEP = cep.replace(/\D/g, '');

    if (cleanCEP.length !== 8) return;

    setIsLoadingCEP(true);
    setErrors((prev) => ({ ...prev, cep: undefined }));

    try {
      const result = await fetchAddressByCEP(cleanCEP);
      if (result) {
        setFormData((prev) => ({
          ...prev,
          address: {
            ...prev.address,
            cep: cleanCEP.replace(/(\d{5})(\d{3})/, '$1-$2'),
            logradouro: result.logradouro,
            bairro: result.bairro,
            cidade: result.localidade,
            estado: result.uf,
          },
        }));
      }
    } catch (error) {
      console.error('Error searching ZIP code:', error);
      setErrors((prev) => ({
        ...prev,
        cep: error instanceof Error ? error.message : 'Error searching ZIP code',
      }));
    } finally {
      setIsLoadingCEP(false);
    }
  }, [formData.address.cep]);

  const handleCEPBlur = useCallback(() => {
    const cleanCEP = formData.address.cep.replace(/\D/g, '');
    if (cleanCEP.length === 8) {
      handleCEPSearch(cleanCEP);
    }
  }, [formData.address.cep, handleCEPSearch]);

  const handleCEPChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const formatted = value
      .replace(/\D/g, '')
      .slice(0, 8)
      .replace(/(\d{5})(\d{1,3})/, '$1-$2');
    updateAddress('cep', formatted);
    if (errors.cep) {
      setErrors((prev) => ({ ...prev, cep: undefined }));
    }
  }, [errors.cep, updateAddress]);

  const validateForm = useCallback((): boolean => {
    const newErrors: Partial<Record<keyof CustomerFormData, string>> = {};

    if (!formData.nome.trim()) {
      newErrors.nome = 'Name is required';
    }

    if (!formData.documento.trim()) {
      newErrors.documento = 'Document is required';
    } else if (formData.tipoPessoa === 'pf' && formData.documento.length < 11) {
      newErrors.documento = 'SSN must have 11 digits';
    } else if (formData.tipoPessoa === 'pj' && formData.documento.length < 14) {
      newErrors.documento = 'Tax ID must have 14 digits';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email';
    }

    if (!formData.phone.number.trim()) {
      newErrors.phone = 'Phone is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSave = useCallback(async () => {
    if (!validateForm()) {
      alert('Please correct the errors in the form.');
      return;
    }

    setIsSaving(true);
    try {
      // Simulate saving
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('Customer data:', formData);
      alert('Customer registered successfully!');
      navigate('/clientes');
    } catch (error) {
      console.error('Error saving:', error);
      alert('Error saving customer. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }, [formData, validateForm, navigate]);

  const handleCancel = useCallback(() => {
    if (confirm('Do you want to cancel? Unsaved changes will be lost.')) {
      navigate('/clientes');
    }
  }, [navigate]);

  const formatDocumento = (value: string, tipo: 'pf' | 'pj'): string => {
    const numbers = value.replace(/\D/g, '');
    if (tipo === 'pf') {
      return numbers
        .slice(0, 11)
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    } else {
      return numbers
        .slice(0, 14)
        .replace(/(\d{2})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1/$2')
        .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 w-full">
      <PageHeader
        title="New Customer"
        subtitle="Register new customer in the system"
        icon={UserPlus}
        actions={
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleCancel}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-text-primary hover:bg-brand-slate/20 rounded-lg transition-all duration-150"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2.5 bg-gradient-to-r from-brand-slate to-brand-steel hover:from-brand-steel hover:to-brand-dark text-brand-white text-sm font-semibold rounded-lg transition-all duration-150 shadow-elevation-2 disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">{isSaving ? 'Saving...' : 'Save Customer'}</span>
              <span className="sm:hidden">{isSaving ? 'Saving...' : 'Save'}</span>
            </button>
          </div>
        }
      />

      <div className="bg-brand-white rounded-2xl border border-brand-slate/50 shadow-sm shadow-brand-dark/10 p-4 sm:p-6">
        <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-6 sm:space-y-8">
          {/* Section: Type and Basic Data */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-text-primary mb-3 sm:mb-4 flex items-center gap-2">
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-brand-slate/20 text-brand-slate flex items-center justify-center text-xs sm:text-sm font-bold">1</span>
              Basic Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <SelectField
                label="Person Type"
                value={formData.tipoPessoa}
                onChange={(e) => updateField('tipoPessoa', e.target.value as 'pf' | 'pj')}
                options={[
                  { value: 'pf', label: 'Individual' },
                  { value: 'pj', label: 'Business Entity' },
                ]}
              />
              <FormField
                label="Name *"
                value={formData.nome}
                onChange={(e) => updateField('nome', e.target.value)}
                error={errors.nome}
                placeholder={formData.tipoPessoa === 'pf' ? 'Full name' : 'Company name'}
              />
              <FormField
                label={formData.tipoPessoa === 'pf' ? 'SSN *' : 'Tax ID *'}
                value={formData.documento}
                onChange={(e) => updateField('documento', formatDocumento(e.target.value, formData.tipoPessoa))}
                error={errors.documento}
                placeholder={formData.tipoPessoa === 'pf' ? '000.000.000-00' : '00.000.000/0000-00'}
              />
            </div>
          </div>

          {/* Section: Contact */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-text-primary mb-3 sm:mb-4 flex items-center gap-2">
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-brand-sky/20 text-brand-dark flex items-center justify-center text-xs sm:text-sm font-bold">2</span>
              Contact
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <FormField
                label="Email *"
                type="email"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                error={errors.email}
                placeholder="example@email.com"
              />
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">
                  Phone *
                </label>
                <div className="flex gap-2 sm:gap-3">
                  <InputBase
                    type="tel"
                    value={formData.phone.number}
                    onChange={(e) => {
                      const numbers = e.target.value.replace(/\D/g, '').slice(0, 11);
                      const formatted = numbers
                        .replace(/(\d{2})(\d)/, '($1) $2')
                        .replace(/(\d{5})(\d{4})$/, '$1-$2');
                      updatePhone('number', formatted);
                    }}
                    placeholder="(00) 00000-0000"
                    hasError={!!errors.phone}
                    className="font-mono"
                  />
                  <label className="flex flex-col items-center justify-center gap-1 cursor-pointer h-11 px-2">
                    <span className="text-xs font-medium text-text-secondary">WhatsApp</span>
                    <input
                      type="checkbox"
                      checked={formData.phone.isWhatsapp}
                      onChange={(e) => updatePhone('isWhatsapp', e.target.checked)}
                      className="w-4 h-4 rounded border-brand-slate text-brand-slate focus:ring-brand-slate"
                    />
                  </label>
                </div>
                {errors.phone && <span className="text-status-danger text-xs mt-1">{errors.phone}</span>}
              </div>
            </div>
          </div>

          {/* Section: Address */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-text-primary mb-3 sm:mb-4 flex items-center gap-2">
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-status-success/20 text-status-success flex items-center justify-center text-xs sm:text-sm font-bold">3</span>
              Address
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <CEPField
                label="ZIP Code"
                value={formData.address.cep}
                onChange={handleCEPChange}
                onBlur={handleCEPBlur}
                onSearch={handleCEPSearch}
                isLoading={isLoadingCEP}
                error={errors.cep}
              />
              <div className="sm:col-span-2">
                <FormField
                  label="Street"
                  value={formData.address.logradouro}
                  onChange={(e) => updateAddress('logradouro', e.target.value)}
                  placeholder="Street, Avenue, etc."
                />
              </div>
              <FormField
                label="Number"
                value={formData.address.numero}
                onChange={(e) => updateAddress('numero', e.target.value)}
                placeholder="123"
              />
              <FormField
                label="Complement"
                value={formData.address.complemento}
                onChange={(e) => updateAddress('complemento', e.target.value)}
                placeholder="Apt, Suite, etc."
              />
              <FormField
                label="Neighborhood"
                value={formData.address.bairro}
                onChange={(e) => updateAddress('bairro', e.target.value)}
              />
              <FormField
                label="City"
                value={formData.address.cidade}
                onChange={(e) => updateAddress('cidade', e.target.value)}
              />
              <FormField
                label="State"
                value={formData.address.estado}
                onChange={(e) => updateAddress('estado', e.target.value)}
                placeholder="ST"
                maxLength={2}
              />
            </div>
          </div>

          {/* Section: Settings */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-text-primary mb-3 sm:mb-4 flex items-center gap-2">
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-status-warning/20 text-status-warning flex items-center justify-center text-xs sm:text-sm font-bold">4</span>
              Settings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <SelectField
                label="Status"
                value={formData.status}
                onChange={(e) => updateField('status', e.target.value as 'ativo' | 'inativo')}
                options={[
                  { value: 'ativo', label: 'Active' },
                  { value: 'inativo', label: 'Inactive' },
                ]}
              />
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-text-secondary mb-1">
                  Notes
                </label>
                <textarea
                  value={formData.observacoes}
                  onChange={(e) => updateField('observacoes', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-white border border-brand-slate rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-slate/30 focus:border-brand-slate transition-all duration-150 resize-none"
                  placeholder="Additional information about the customer..."
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between pt-4 border-t border-brand-slate/50 gap-3 sm:gap-0">
            <Button variant="ghost" onClick={handleCancel} className="justify-center sm:justify-start">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to list
            </Button>
            <div className="flex items-center gap-2 sm:gap-3 justify-center sm:justify-end">
              <Button variant="secondary" onClick={handleCancel} className="flex-1 sm:flex-none justify-center">
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 sm:flex-none justify-center"
              >
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? 'Saving...' : 'Save Customer'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
