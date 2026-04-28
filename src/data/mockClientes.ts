export interface Cliente {
  id: string;
  tipo: 'pf' | 'pj';
  nome: string;
  documento: string;
  email: string;
  telefone: string;
  cidade: string;
  estado: string;
  classificacao: string;
  clienteDesde: string;
  ultimaCompra?: string;
  valorTotalGasto: number;
  status: 'ativo' | 'inativo' | 'bloqueado';
}

export const mockClientes: Cliente[] = [
  {
    id: '1',
    tipo: 'pf',
    nome: 'João da Silva Santos',
    documento: '123.456.789-00',
    email: 'joao.silva@email.com',
    telefone: '(11) 98765-4321',
    cidade: 'São Paulo',
    estado: 'SP',
    classificacao: 'VIP',
    clienteDesde: '2022-03-15',
    ultimaCompra: '2024-01-20',
    valorTotalGasto: 15750.00,
    status: 'ativo',
  },
  {
    id: '2',
    tipo: 'pj',
    nome: 'Auto Peças Premium Ltda',
    documento: '12.345.678/0001-90',
    email: 'contato@autopremiums.com.br',
    telefone: '(11) 3456-7890',
    cidade: 'São Paulo',
    estado: 'SP',
    classificacao: 'Atacado',
    clienteDesde: '2021-07-10',
    ultimaCompra: '2024-01-25',
    valorTotalGasto: 45230.50,
    status: 'ativo',
  },
  {
    id: '3',
    tipo: 'pf',
    nome: 'Maria Fernanda Oliveira',
    documento: '987.654.321-00',
    email: 'maria.fo@email.com',
    telefone: '(21) 97654-3210',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    classificacao: 'Varejo',
    clienteDesde: '2023-01-20',
    ultimaCompra: '2023-12-15',
    valorTotalGasto: 3240.00,
    status: 'ativo',
  },
  {
    id: '4',
    tipo: 'pj',
    nome: 'Oficina do Bairro S/A',
    documento: '98.765.432/0001-10',
    email: 'financeiro@oficinabairro.com.br',
    telefone: '(31) 3456-7891',
    cidade: 'Belo Horizonte',
    estado: 'MG',
    classificacao: 'Atacado',
    clienteDesde: '2020-11-05',
    ultimaCompra: '2024-01-22',
    valorTotalGasto: 78900.75,
    status: 'ativo',
  },
  {
    id: '5',
    tipo: 'pf',
    nome: 'Carlos Alberto Souza',
    documento: '456.789.123-00',
    email: 'carlos.souza@email.com',
    telefone: '(41) 99876-5432',
    cidade: 'Curitiba',
    estado: 'PR',
    classificacao: 'Varejo',
    clienteDesde: '2023-06-18',
    valorTotalGasto: 0,
    status: 'inativo',
  },
  {
    id: '6',
    tipo: 'pf',
    nome: 'Ana Paula Rodrigues',
    documento: '789.123.456-00',
    email: 'ana.rodrigues@email.com',
    telefone: '(51) 98765-1234',
    cidade: 'Porto Alegre',
    estado: 'RS',
    classificacao: 'Varejo',
    clienteDesde: '2022-09-30',
    ultimaCompra: '2024-01-18',
    valorTotalGasto: 8760.25,
    status: 'ativo',
  },
  {
    id: '7',
    tipo: 'pj',
    nome: 'Centro Automotivo Express',
    documento: '45.678.901/0001-23',
    email: 'compras@autocentro.com.br',
    telefone: '(19) 3234-5678',
    cidade: 'Campinas',
    estado: 'SP',
    classificacao: 'Atacado',
    clienteDesde: '2021-04-12',
    ultimaCompra: '2023-11-30',
    valorTotalGasto: 125430.00,
    status: 'bloqueado',
  },
  {
    id: '8',
    tipo: 'pf',
    nome: 'Pedro Henrique Lima',
    documento: '321.654.987-00',
    email: 'pedro.lima@email.com',
    telefone: '(11) 95555-4444',
    cidade: 'Santos',
    estado: 'SP',
    classificacao: 'Varejo',
    clienteDesde: '2023-08-25',
    ultimaCompra: '2024-01-10',
    valorTotalGasto: 5420.80,
    status: 'ativo',
  },
  {
    id: '9',
    tipo: 'pj',
    nome: 'Mecânica Rápida Eireli',
    documento: '67.890.123/0001-45',
    email: 'atendimento@mecanicarapida.com',
    telefone: '(13) 3467-8901',
    cidade: 'São Vicente',
    estado: 'SP',
    classificacao: 'Varejo',
    clienteDesde: '2022-12-01',
    ultimaCompra: '2024-01-15',
    valorTotalGasto: 18750.00,
    status: 'ativo',
  },
  {
    id: '10',
    tipo: 'pf',
    nome: 'Fernanda Costa Mendes',
    documento: '654.321.987-00',
    email: 'fernanda.costa@email.com',
    telefone: '(71) 98888-7777',
    cidade: 'Salvador',
    estado: 'BA',
    classificacao: 'VIP',
    clienteDesde: '2021-01-15',
    ultimaCompra: '2024-01-23',
    valorTotalGasto: 34560.90,
    status: 'ativo',
  },
  {
    id: '11',
    tipo: 'pj',
    nome: 'Peças & Serviços Gerais Ltda',
    documento: '34.567.890/0001-67',
    email: 'vendas@pecasgerais.com.br',
    telefone: '(81) 3456-7892',
    cidade: 'Recife',
    estado: 'PE',
    classificacao: 'Atacado',
    clienteDesde: '2020-05-20',
    ultimaCompra: '2024-01-21',
    valorTotalGasto: 98760.45,
    status: 'ativo',
  },
  {
    id: '12',
    tipo: 'pf',
    nome: 'Ricardo Almeida Pereira',
    documento: '147.258.369-00',
    email: 'ricardo.ap@email.com',
    telefone: '(85) 99999-8888',
    cidade: 'Fortaleza',
    estado: 'CE',
    classificacao: 'Varejo',
    clienteDesde: '2023-04-10',
    valorTotalGasto: 1890.50,
    status: 'inativo',
  },
];

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const formatDate = (dateString?: string): string => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('pt-BR');
};

export const getStatusColor = (status: Cliente['status']): string => {
  const colors = {
    ativo: 'bg-[#27AE60]/10 text-[#27AE60] border-[#27AE60]/20',
    inativo: 'bg-[#9EAABF]/10 text-[#6B7C93] border-[#9EAABF]/20',
    bloqueado: 'bg-[#EB5757]/10 text-[#EB5757] border-[#EB5757]/20',
  };
  return colors[status];
};

export const getStatusLabel = (status: Cliente['status']): string => {
  const labels = {
    ativo: 'Ativo',
    inativo: 'Inativo',
    bloqueado: 'Bloqueado',
  };
  return labels[status];
};

export const getClassificacaoColor = (classificacao: string): string => {
  const colors: Record<string, string> = {
    'VIP': 'bg-[#F2994A]/10 text-[#F2994A] border-[#F2994A]/20',
    'Atacado': 'bg-[#2D9CDB]/10 text-[#2D9CDB] border-[#2D9CDB]/20',
    'Varejo': 'bg-[#9EAABF]/10 text-[#6B7C93] border-[#9EAABF]/20',
  };
  return colors[classificacao] || colors['Varejo'];
};
