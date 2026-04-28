export interface Phone {
  id: string;
  number: string;
  isWhatsapp: boolean;
}

export interface Email {
  id: string;
  address: string;
}

export interface Address {
  cep: string;
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  estado: string;
  pais: string;
  referencia: string;
}

export interface Responsavel {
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

export interface Customer {
  tipoPessoa: 'pf' | 'pj';
  clienteDesde: string;
  classificacao: string;

  pf?: {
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
  };

  pj?: {
    razaoSocial: string;
    nomeFantasia: string;
    cnpj: string;
    inscricaoEstadual: string;
    dataAbertura: string;
    idadeEmpresa: number;
    segmento: string;
  };

  responsavel?: Responsavel;
  phones: Phone[];
  emails: Email[];
  address: Address;

  fiscal: {
    tipoContribuinte: string;
    emitirNotasFiscais: boolean;
    issRetido: boolean;
    consumidorFinal: boolean;
    inscricaoEstadual: string;
    inscricaoSuframa: string;
    produtorRural: boolean;
  };

  financeiro: {
    creditoLiberado: number;
    valorGasto: number;
    saldo: number;
    valorConsumido: number;
    valorCustos: number;
    valorLucratividade: number;
    percentualLucratividade: number;
  };

  marketing: {
    origem: string;
    quemIndicou: string;
    relacaoFamiliar: string;
    aceitaSms: boolean;
    aceitaEmailMkt: boolean;
    aceitaWhatsapp: boolean;
  };
}

export type TabId =
  | 'dados-gerais'
  | 'responsavel-contatos'
  | 'endereco'
  | 'fiscal'
  | 'financeiro'
  | 'marketing';

export interface Tab {
  id: TabId;
  label: string;
}
