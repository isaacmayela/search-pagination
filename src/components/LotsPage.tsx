import { useNavigate, useParams } from 'react-router-dom';
import lotsData from '../mock/lots.json';
import './LotsPage.css';

interface Lot {
  id: string;
  lot_number: string;
  expiration_date: string;
  manufacturing_date: string;
  supplier: string;
  manufacturer: string;
  quantity_available: number;
  alert_threshold: number;
  sale_price: number;
  warehouse: string;
}

export function LotsPage() {
  const navigate = useNavigate();
  const { articleId } = useParams();
  const lots: Lot[] = lotsData;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const isLowStock = (lot: Lot) => lot.quantity_available <= lot.alert_threshold;
  const isExpiringSoon = (lot: Lot) => {
    const expDate = new Date(lot.expiration_date);
    const threeMonths = new Date();
    threeMonths.setMonth(threeMonths.getMonth() + 3);
    return expDate <= threeMonths;
  };

  return (
    <div className="lots-container">
      <header className="lots-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Retour
        </button>
        <div className="header-content">
          <h1>Lots Disponibles</h1>
          <p className="subtitle">Article: {articleId}</p>
        </div>
      </header>

      <div className="lots-grid">
        {lots.map((lot, index) => (
          <div
            key={lot.id}
            className={`lot-card ${isLowStock(lot) ? 'low-stock' : ''} ${isExpiringSoon(lot) ? 'expiring-soon' : ''}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="lot-card-header">
              <span className="lot-number">{lot.lot_number}</span>
              <span className="lot-price">{lot.sale_price.toFixed(2)} €</span>
            </div>

            <div className="lot-card-body">
              <div className="lot-info-row">
                <span className="lot-label">Quantité</span>
                <span className={`lot-value ${isLowStock(lot) ? 'warning' : ''}`}>
                  {lot.quantity_available} unités
                  {isLowStock(lot) && <span className="badge-warning">Stock bas</span>}
                </span>
              </div>

              <div className="lot-info-row">
                <span className="lot-label">Seuil d'alerte</span>
                <span className="lot-value">{lot.alert_threshold} unités</span>
              </div>

              <div className="lot-divider" />

              <div className="lot-info-row">
                <span className="lot-label">Fabrication</span>
                <span className="lot-value">{formatDate(lot.manufacturing_date)}</span>
              </div>

              <div className="lot-info-row">
                <span className="lot-label">Expiration</span>
                <span className={`lot-value ${isExpiringSoon(lot) ? 'warning' : ''}`}>
                  {formatDate(lot.expiration_date)}
                  {isExpiringSoon(lot) && <span className="badge-warning">Bientôt</span>}
                </span>
              </div>

              <div className="lot-divider" />

              <div className="lot-info-row">
                <span className="lot-label">Fournisseur</span>
                <span className="lot-value small">{lot.supplier}</span>
              </div>

              <div className="lot-info-row">
                <span className="lot-label">Fabricant</span>
                <span className="lot-value small">{lot.manufacturer}</span>
              </div>

              <div className="lot-info-row">
                <span className="lot-label">Entrepôt</span>
                <span className="lot-value small">{lot.warehouse}</span>
              </div>
            </div>

            <div className="lot-card-footer">
              <span className="lot-id">{lot.id.slice(0, 8)}...</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
