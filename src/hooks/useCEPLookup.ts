import { useState, useCallback } from 'react';

interface CEPLookupResult {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

interface UseCEPLookupReturn {
  lookupCEP: (cep: string) => Promise<CEPLookupResult | null>;
  isLoading: boolean;
  error: string | null;
}

export function useCEPLookup(): UseCEPLookupReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const lookupCEP = useCallback(async (cep: string): Promise<CEPLookupResult | null> => {
    const cleanCEP = cep.replace(/\D/g, '');

    if (cleanCEP.length !== 8) {
      setError('CEP deve ter 8 dígitos');
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`);
      const data: CEPLookupResult = await response.json();

      if (data.erro) {
        setError('CEP não encontrado');
        return null;
      }

      return data;
    } catch {
      setError('Erro ao consultar CEP');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { lookupCEP, isLoading, error };
}
