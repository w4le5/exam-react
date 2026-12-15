import { Link } from 'react-router-dom';

export function NotFound({ text = 'Страница не найдена' }: { text?: string }) {
  return (
    <div className="not-found">
      <p className="not-found__code">404</p>
      <p>{text}</p>
      <Link to="/" className="btn">
        На главную
      </Link>
    </div>
  );
}

export function NotFoundPage() {
  return <NotFound />;
}
