export interface CEPLookupResult {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

export async function fetchAddressByCEP(cep: string): Promise<CEPLookupResult | null> {
  const cleanCEP = cep.replace(/\D/g, '');

  if (cleanCEP.length !== 8) {
    throw new Error('ZIP code must have 8 digits');
  }

  const response = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`);
  const data: CEPLookupResult = await response.json();

  if (data.erro) {
    throw new Error('ZIP code not found');
  }

  return data;
}
