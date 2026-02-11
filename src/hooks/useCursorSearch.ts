import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useGetItemsQuery, type Item } from '../services/itemsApi';

interface UseCursorSearchReturn {
  search: string;
  setSearch: (value: string) => void;
  items: Item[];
  isLoading: boolean;
  isFetching: boolean;
  hasMore: boolean;
  loadMore: () => void;
}

const DEBOUNCE_DELAY = 400;

export function useCursorSearch(): UseCursorSearchReturn {
  // État de l'input de recherche (valeur immédiate)
  const [search, setSearch] = useState('');
  // Valeur debouncée pour les appels API
  const [debouncedSearch, setDebouncedSearch] = useState('');
  // Cursor pour la pagination
  const [cursor, setCursor] = useState<string | null>(null);
  // Accumulation des résultats
  const [accumulatedItems, setAccumulatedItems] = useState<Item[]>([]);
  // Ref pour tracker si c'est une nouvelle recherche
  const isNewSearchRef = useRef(false);

  // Debounce de la recherche
  useEffect(() => {
    const timer = setTimeout(() => {
      if (search !== debouncedSearch) {
        isNewSearchRef.current = true;
        setDebouncedSearch(search);
        setCursor(null);
        setAccumulatedItems([]);
      }
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [search, debouncedSearch]);

  // RTK Query - fetch des items
  const {
    data,
    isLoading,
    isFetching,
  } = useGetItemsQuery(
    { search: debouncedSearch, cursor },
    { refetchOnMountOrArgChange: true }
  );

  // Accumulation des résultats quand les données arrivent
  useEffect(() => {
    if (data?.results) {
      if (isNewSearchRef.current) {
        // Nouvelle recherche : remplacer les résultats
        setAccumulatedItems(data.results);
        isNewSearchRef.current = false;
      } else if (cursor !== null) {
        // Pagination : accumuler les résultats
        setAccumulatedItems(prev => {
          // Éviter les doublons
          const existingIds = new Set(prev.map(item => item.id));
          const newItems = data.results.filter(item => !existingIds.has(item.id));
          return [...prev, ...newItems];
        });
      } else {
        // Premier chargement
        setAccumulatedItems(data.results);
      }
    }
  }, [data, cursor]);

  // Calcul de hasMore
  const hasMore = useMemo(() => {
    return data?.nextCursor !== null && data?.nextCursor !== undefined;
  }, [data?.nextCursor]);

  // Fonction pour charger plus
  const loadMore = useCallback(() => {
    if (data?.nextCursor && !isFetching) {
      setCursor(data.nextCursor);
    }
  }, [data?.nextCursor, isFetching]);

  return {
    search,
    setSearch,
    items: accumulatedItems,
    isLoading,
    isFetching,
    hasMore,
    loadMore,
  };
}
