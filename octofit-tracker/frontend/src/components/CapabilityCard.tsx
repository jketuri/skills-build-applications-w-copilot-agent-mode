import { useEffect, useState, type ReactNode } from 'react';
import { getJson } from '../api/client.js';

type Props<T> = {
  title: string;
  description: string;
  endpoint: string;
  dataKey: string;
  emptyText: string;
  renderItem: (item: T) => ReactNode;
};

export function CapabilityCard<T>({ title, description, endpoint, dataKey, emptyText, renderItem }: Props<T>) {
  const [items, setItems] = useState<T[]>([]);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let active = true;
    getJson<Record<string, unknown>>(endpoint).then((response) => {
      const result = response[dataKey];
      if (!Array.isArray(result)) throw new Error(`Expected ${dataKey} in the API response`);
      if (active) {
        setItems(result as T[]);
        setStatus('success');
      }
    }).catch((error: unknown) => {
      if (active) {
        setErrorMessage(error instanceof Error ? error.message : 'Unknown error');
        setStatus('error');
      }
    });
    return () => {
      active = false;
    };
  }, [dataKey, endpoint]);

  return <section className="card h-100"><div className="card-body">
    <h2 className="h4">{title}</h2>
    <p>{description}</p>
    {status === 'loading' && <p role="status">Loading {title.toLowerCase()}...</p>}
    {status === 'error' && <p role="alert">Unable to load {title.toLowerCase()}: {errorMessage}</p>}
    {status === 'success' && items.length === 0 && <p>{emptyText}</p>}
    {status === 'success' && items.length > 0 && <ul aria-label={title}>
      {items.map((item, index) => <li key={index}>{renderItem(item)}</li>)}
    </ul>}
  </div></section>;
}
