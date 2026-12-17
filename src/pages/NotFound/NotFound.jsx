import { Link } from 'react-router-dom';
import SeoHead from '@/components/SeoHead/SeoHead';

const NotFound = () => {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '100px 20px' }}>
      <SeoHead
        title="Сторінку не знайдено"
        description="Запитану сторінку не знайдено."
        path="/404"
        noindex
      />
      <h1 style={{ marginBottom: '16px' }}>404 — Сторінку не знайдено</h1>
      <p style={{ marginBottom: '28px', color: '#666' }}>
        На жаль, запитаної сторінки не існує або вона була переміщена.
      </p>
      <Link to="/" className="btn btnPrimary">
        На головну
      </Link>
    </div>
  );
};

export default NotFound;
