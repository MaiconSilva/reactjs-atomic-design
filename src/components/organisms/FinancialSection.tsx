import { SectionCard } from './SectionCard';
import { CurrencyField } from '../molecules/CurrencyField';
import { Label } from '../atoms/Label';
import { Icon } from '../atoms/Icon';
import { Lock, TrendingUp } from 'lucide-react';

export interface FinancialData {
  creditoLiberado: number;
  valorGasto: number;
  saldo: number;
  valorConsumido: number;
  valorCustos: number;
  valorLucratividade: number;
  percentualLucratividade: number;
}

export interface FinancialSectionProps {
  data: FinancialData;
  onChange: (field: keyof FinancialData, value: number) => void;
}

export function FinancialSection({ data, onChange }: FinancialSectionProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <SectionCard title="Crédito e Saldo" subtitle="Gerenciamento de crédito do cliente">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <CurrencyField
            label="Crédito Liberado"
            value={data.creditoLiberado}
            onChange={(value) => onChange('creditoLiberado', value)}
          />
          <CurrencyField
            label="Valor Gasto"
            value={data.valorGasto}
            onChange={(value) => onChange('valorGasto', value)}
          />
          <div>
            <Label>Saldo</Label>
            <div className="relative mt-1.5">
              <div className="h-11 px-3.5 flex items-center gap-2 bg-surface-sunken border border-structure-border rounded-lg text-ink-muted">
                <span className="font-mono text-sm">R$</span>
                <span className="flex-grow font-mono text-sm text-ink">
                  {formatCurrency(data.saldo).replace('R$', '').trim()}
                </span>
                <Icon icon={Lock} size="sm" />
              </div>
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Métricas de Consumo" subtitle="Dados calculados automaticamente">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          <div>
            <Label>Valor Consumido (OS)</Label>
            <div className="relative mt-1.5">
              <div className="h-11 px-3.5 flex items-center gap-2 bg-surface-sunken border border-structure-border rounded-lg text-ink-muted">
                <span className="font-mono text-sm">R$</span>
                <span className="flex-grow font-mono text-sm text-ink">
                  {formatCurrency(data.valorConsumido).replace('R$', '').trim()}
                </span>
                <Icon icon={Lock} size="sm" />
              </div>
            </div>
          </div>

          <div>
            <Label>Valor de Custos</Label>
            <div className="relative mt-1.5">
              <div className="h-11 px-3.5 flex items-center gap-2 bg-surface-sunken border border-structure-border rounded-lg text-ink-muted">
                <span className="font-mono text-sm">R$</span>
                <span className="flex-grow font-mono text-sm text-ink">
                  {formatCurrency(data.valorCustos).replace('R$', '').trim()}
                </span>
                <Icon icon={Lock} size="sm" />
              </div>
            </div>
          </div>

          <div>
            <Label>Valor Lucratividade</Label>
            <div className="relative mt-1.5">
              <div className="h-11 px-3.5 flex items-center gap-2 bg-surface-sunken border border-structure-border rounded-lg text-ink-muted">
                <span className="font-mono text-sm">R$</span>
                <span className="flex-grow font-mono text-sm text-ink">
                  {formatCurrency(data.valorLucratividade).replace('R$', '').trim()}
                </span>
                <Icon icon={Lock} size="sm" />
              </div>
            </div>
          </div>

          <div>
            <Label>% Lucratividade</Label>
            <div className="relative mt-1.5">
              <div className="h-11 px-3.5 flex items-center gap-2 bg-surface-sunken border border-structure-border rounded-lg text-ink-muted">
                <span className="flex-grow font-mono text-sm text-ink">
                  {data.percentualLucratividade.toFixed(2)}
                </span>
                <span className="font-mono text-sm">%</span>
                <Icon icon={Lock} size="sm" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-6 bg-gradient-to-br from-accent-cobaltSubtle to-transparent border border-structure-border rounded-xl">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0 bg-white p-4 rounded-xl border border-structure-border shadow-elevation-2 w-full md:w-56 h-36 flex flex-col justify-center items-center">
              <div className="flex items-center gap-2 text-accent-cobalt mb-2">
                <Icon icon={TrendingUp} size="sm" />
                <span className="font-semibold text-sm">Desempenho Geral</span>
              </div>
              <div className="text-3xl font-bold text-ink tracking-tight">
                {Math.round(data.percentualLucratividade * 2.28)}%
              </div>
              <div className="text-xs text-ink-muted uppercase tracking-wider mt-1">
                Eficiência Operacional
              </div>
            </div>
            <div className="flex-grow space-y-3">
              <h3 className="font-semibold text-ink">Análise de Fluxo</h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                Os dados financeiros apresentados nesta seção são consolidados automaticamente 
                a partir das ordens de serviço e faturas emitidas no período vigente.
              </p>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
