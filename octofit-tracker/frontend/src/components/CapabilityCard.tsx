import { useEffect, useState, type ReactNode } from 'react';

type Props<T> = {
  title: string;
  description: string;
  loadItems: () => Promise<T[]>;
  emptyText: string;
  renderItem: (item: T) => ReactNode;
};

export function CapabilityCard<T>({ title, description, loadItems, emptyText, renderItem }: Props<T>) {
  const [items, setItems] = useState<T[]>([]);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let active = true;
    loadItems().then((result) => {
      if (active) {
        setItems(result);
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
  }, [loadItems]);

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
