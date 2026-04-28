import { z } from 'zod';
import { validateCPF, validateCNPJ } from '../utils/formatters';

export const phoneSchema = z.object({
  id: z.string(),
  number: z.string(),
  isWhatsapp: z.boolean().default(false),
});

export const emailSchema = z.object({
  id: z.string(),
  address: z.string(),
});

export const addressSchema = z.object({
  cep: z.string(),
  logradouro: z.string(),
  numero: z.string(),
  complemento: z.string(),
  bairro: z.string(),
  cidade: z.string(),
  estado: z.string(),
  pais: z.string().default('br'),
  referencia: z.string(),
});

export const responsavelSchema = z.object({
  cpf: z.string()
    .transform((val) => val || '')
    .refine(
      (val) => !val || validateCPF(val),
      { message: 'CPF inválido' }
    ),
  rg: z.string(),
  nomeCompleto: z.string(),
  apelido: z.string(),
  dataNascimento: z.string(),
  idade: z.number().default(0),
  sexo: z.string(),
  cargo: z.string(),
  profissao: z.string(),
  vencimentoCnh: z.string(),
});

export const pfSchema = z.object({
  nomeCompleto: z.string(),
  apelido: z.string(),
  cpf: z.string()
    .transform((val) => val || '')
    .refine(
      (val) => !val || validateCPF(val),
      { message: 'CPF inválido' }
    ),
  rg: z.string(),
  sexo: z.string(),
  dataNascimento: z.string(),
  idade: z.number().default(0),
  vencimentoCnh: z.string(),
  profissao: z.string(),
  cargo: z.string(),
});

export const pjSchema = z.object({
  razaoSocial: z.string(),
  nomeFantasia: z.string(),
  cnpj: z.string()
    .transform((val) => val || '')
    .refine(
      (val) => !val || validateCNPJ(val),
      { message: 'CNPJ inválido' }
    ),
  inscricaoEstadual: z.string(),
  dataAbertura: z.string(),
  idadeEmpresa: z.number().default(0),
  segmento: z.string(),
});

export const fiscalSchema = z.object({
  tipoContribuinte: z.string().default('Contribuinte'),
  emitirNotasFiscais: z.boolean().default(false),
  issRetido: z.boolean().default(false),
  consumidorFinal: z.boolean().default(false),
  inscricaoEstadual: z.string(),
  inscricaoSuframa: z.string(),
  produtorRural: z.boolean().default(false),
});

export const financeiroSchema = z.object({
  creditoLiberado: z.number().default(0),
  valorGasto: z.number().default(0),
  saldo: z.number().default(0),
  valorConsumido: z.number().default(0),
  valorCustos: z.number().default(0),
  valorLucratividade: z.number().default(0),
  percentualLucratividade: z.number().default(0),
});

export const marketingSchema = z.object({
  origem: z.string(),
  quemIndicou: z.string(),
  relacaoFamiliar: z.string(),
  aceitaSms: z.boolean().default(false),
  aceitaEmailMkt: z.boolean().default(false),
  aceitaWhatsapp: z.boolean().default(false),
});

export const customerSchema = z.object({
  tipoPessoa: z.enum(['pf', 'pj']).default('pf'),
  clienteDesde: z.string(),
  classificacao: z.string().default('Varejo'),
  pf: pfSchema.optional(),
  pj: pjSchema.optional(),
  responsavel: responsavelSchema.optional(),
  phones: z.array(phoneSchema).default([]),
  emails: z.array(emailSchema).default([]),
  address: addressSchema.default({
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',
    pais: 'br',
    referencia: '',
  }),
  fiscal: fiscalSchema.default({
    tipoContribuinte: 'Contribuinte',
    emitirNotasFiscais: false,
    issRetido: false,
    consumidorFinal: false,
    inscricaoEstadual: '',
    inscricaoSuframa: '',
    produtorRural: false,
  }),
  financeiro: financeiroSchema.default({
    creditoLiberado: 0,
    valorGasto: 0,
    saldo: 0,
    valorConsumido: 0,
    valorCustos: 0,
    valorLucratividade: 0,
    percentualLucratividade: 0,
  }),
  marketing: marketingSchema.default({
    origem: '',
    quemIndicou: '',
    relacaoFamiliar: '',
    aceitaSms: false,
    aceitaEmailMkt: true,
    aceitaWhatsapp: true,
  }),
});

export type CustomerFormData = z.infer<typeof customerSchema>;
