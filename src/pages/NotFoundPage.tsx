import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="status">
      <h1>404</h1>
      <p>Не найдено</p>
      <Link to="/">На главную</Link>
    </div>
  );
}
