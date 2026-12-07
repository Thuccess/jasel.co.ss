'use client';

import { Icon } from '@/components/ui/Icon';
import { useId, useState, type ReactNode } from 'react';

export interface CatalogueEntry {
  id: string;
  searchText: string;
  categories: string[];
  content: ReactNode;
}

export function CatalogueExplorer({
  kind,
  entries,
  categories,
  gridClass,
}: {
  kind: 'services' | 'programmes';
  entries: CatalogueEntry[];
  categories: { id: string; label: string }[];
  gridClass: string;
}) {
  const id = useId();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const words = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  const filtered = query.length > 0 || category !== 'all';
  const matches = entries.filter(
    (entry) =>
      (category === 'all' || entry.categories.includes(category)) &&
      words.every((word) =>
        entry.searchText.toLocaleLowerCase().includes(word),
      ),
  );
  function reset() {
    setQuery('');
    setCategory('all');
  }

  return (
    <div className="catalogue-explorer">
      <div className="catalogue-toolbar">
        <div className="catalogue-search">
          <Icon name="search" />
          <label className="sr-only" htmlFor={`${id}-search`}>
            Search {kind}
          </label>
          <input
            id={`${id}-search`}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${kind} or a business goal…`}
            aria-controls={`${id}-results`}
          />
          {query && (
            <button
              type="button"
              className="clear-search"
              aria-label="Clear search"
              onClick={() => setQuery('')}
            >
              <Icon name="close" />
            </button>
          )}
        </div>
        <span className="catalogue-hint">
          Find the right support for your next step.
        </span>
      </div>
      <div
        className="catalogue-filters"
        role="group"
        aria-label={`Filter ${kind}`}
      >
        {[{ id: 'all', label: `All ${kind}` }, ...categories].map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={category === item.id}
            aria-controls={`${id}-results`}
            onClick={() => setCategory(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="catalogue-summary">
        <p role="status">
          Showing <strong>{matches.length}</strong> of {entries.length} {kind}
        </p>
        {filtered && (
          <button type="button" className="reset-filters" onClick={reset}>
            Reset filters{' '}
            <span aria-hidden="true">
              <Icon name="reset" />
            </span>
          </button>
        )}
      </div>
      <div
        id={`${id}-results`}
        className={`${gridClass} ${filtered ? 'filtered' : ''}`}
      >
        {matches.map((entry) => entry.content)}
      </div>
      {!matches.length && (
        <div className="catalogue-empty">
          <span className="empty-search-icon" aria-hidden="true">
            <Icon name="search" />
          </span>
          <h3>No matching {kind}</h3>
          <p>Try a different keyword or choose another focus area.</p>
          <button type="button" className="button" onClick={reset}>
            Show all {kind}
          </button>
        </div>
      )}
    </div>
  );
}
