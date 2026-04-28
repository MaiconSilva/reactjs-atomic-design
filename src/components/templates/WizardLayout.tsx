import { ReactNode } from 'react';
import { TabNavigation } from '../organisms/TabNavigation';
import { Tab, TabId } from '../../types/customer';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';
import { Save, X, LucideIcon } from 'lucide-react';

export interface WizardLayoutProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  tabs: Tab[];
  activeTab: TabId;
  onTabChange: (tabId: TabId) => void;
  children: ReactNode;
  onSave?: () => void;
  onCancel?: () => void;
  isSaving?: boolean;
}

export function WizardLayout({
  title,
  subtitle,
  icon: IconComponent,
  tabs,
  activeTab,
  onTabChange,
  children,
  onSave,
  onCancel,
  isSaving = false,
}: WizardLayoutProps) {
  return (
    <div className="min-h-screen bg-surface font-sans text-ink antialiased">
      {/* Header */}
      <header className="w-full px-6 py-5 bg-white border-b border-structure-border sticky top-0 z-20">
        <div className="max-w-[1440px] mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            {IconComponent && (
              <div className="w-11 h-11 rounded-xl bg-accent-cobalt/10 flex items-center justify-center">
                <Icon icon={IconComponent} size="sm" className="text-accent-cobalt" />
              </div>
            )}
            <div>
              <h1 className="font-display font-semibold text-xl text-ink tracking-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-ink-muted mt-0.5">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            {onCancel && (
              <Button
                variant="ghost"
                onClick={onCancel}
                type="button"
              >
                <Icon icon={X} size="sm" />
                Cancelar
              </Button>
            )}
            {onSave && (
              <Button
                variant="primary"
                onClick={onSave}
                disabled={isSaving}
                type="button"
              >
                <Icon icon={Save} size="sm" />
                {isSaving ? 'Salvando...' : 'Salvar Cadastro'}
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <TabNavigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={onTabChange}
      />

      {/* Content Area */}
      <main className="w-full max-w-[1440px] mx-auto p-6">
        <div className="animate-slide-up">
          {children}
        </div>
      </main>
    </div>
  );
}
