import itemsData from '../mock/items.json';

export interface Item {
  id: string;
  name: string;
  category: string;
}

export interface PaginatedResponse {
  results: Item[];
  nextCursor: string | null;
}

const PAGE_SIZE = 10;

// Simule un délai réseau
const simulateNetworkDelay = (ms: number = 300) => 
  new Promise(resolve => setTimeout(resolve, ms));

/**
 * Fake API avec pagination par cursor
 * Le cursor représente l'index du prochain élément à charger
 */
export async function fetchItems(
  search: string = '',
  cursor: string | null = null
): Promise<PaginatedResponse> {
  await simulateNetworkDelay();

  const items: Item[] = itemsData;

  // Filtrage par recherche (case-insensitive)
  const filteredItems = search
    ? items.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase())
      )
    : items;

  // Déterminer l'index de départ à partir du cursor
  const startIndex = cursor ? parseInt(cursor, 10) : 0;

  // Extraire la page courante
  const pageItems = filteredItems.slice(startIndex, startIndex + PAGE_SIZE);

  // Calculer le prochain cursor
  const nextIndex = startIndex + PAGE_SIZE;
  const hasMore = nextIndex < filteredItems.length;
  const nextCursor = hasMore ? String(nextIndex) : null;

  return {
    results: pageItems,
    nextCursor,
  };
}
