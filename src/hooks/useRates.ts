import { useCallback, useEffect, useState } from 'react';
import { RatesResponse } from '../types/rates';

const URL = 'https://open.er-api.com/v6/latest/USD';

export function useRates() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [rates, setRates] = useState<Record<string, number>>({ KZT: 525 });

  const load = useCallback(async () => {
    setStatus('loading');
    try {
      const res = await fetch(URL);
      if (!res.ok) throw new Error('Network error');
      const data: RatesResponse = await res.json();
      if (data.result !== 'success') throw new Error('API error');
      setRates(data.rates);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const kztRate = rates.KZT ?? 525;

  return { status, rates, kztRate, reload: load };
}