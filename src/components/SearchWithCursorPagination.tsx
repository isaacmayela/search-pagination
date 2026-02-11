import { useNavigate } from 'react-router-dom';
import { useCursorSearch } from '../hooks/useCursorSearch';
import './SearchWithCursorPagination.css';

export function SearchWithCursorPagination() {
  const navigate = useNavigate();
  const {
    search,
    setSearch,
    items,
    isLoading,
    isFetching,
    hasMore,
    loadMore,
  } = useCursorSearch();

  const handleItemClick = (itemId: string) => {
    navigate(`/lots/${itemId}`);
  };

  return (
    <div className="search-container">
      <header className="search-header">
        <h1>Cursor Pagination Demo</h1>
        <p className="subtitle">RTK Query + Custom Hook</p>
      </header>

      <div className="search-input-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="Rechercher par nom ou catégorie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {isFetching && <span className="input-spinner" />}
      </div>

      {isLoading ? (
        <div className="loading-container">
          <div className="loader" />
          <p>Chargement des résultats...</p>
        </div>
      ) : (
        <>
          <div className="results-info">
            <span>{items.length} résultat{items.length !== 1 ? 's' : ''} affiché{items.length !== 1 ? 's' : ''}</span>
            {search && <span className="search-term">pour "{search}"</span>}
          </div>

          {items.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <p>Aucun résultat trouvé</p>
              {search && <p className="empty-hint">Essayez un autre terme de recherche</p>}
            </div>
          ) : (
            <ul className="items-list">
              {items.map((item, index) => (
                <li
                  key={item.id}
                  className="item-card clickable"
                  style={{ animationDelay: `${(index % 10) * 0.05}s` }}
                  onClick={() => handleItemClick(item.id)}
                >
                  <div className="item-content">
                    <span className="item-name">{item.name}</span>
                    <span className="item-category">{item.category}</span>
                  </div>
                  <span className="item-id">{item.id}</span>
                </li>
              ))}
            </ul>
          )}

          {hasMore && (
            <button
              className="load-more-btn"
              onClick={loadMore}
              disabled={isFetching}
            >
              {isFetching ? (
                <>
                  <span className="btn-spinner" />
                  Chargement...
                </>
              ) : (
                'Charger plus'
              )}
            </button>
          )}
        </>
      )}
    </div>
  );
}
