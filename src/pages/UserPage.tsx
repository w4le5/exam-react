import { Link, useParams } from 'react-router-dom';
import { useGetUserQuery } from '../api/api';
import { NotFoundPage } from './NotFoundPage';

export function UserPage() {
  const id = Number(useParams().id);
  const validId = Number.isInteger(id) && id > 0;
  // «/users/abc» — даже не ходим на сервер
  const { data: u, isLoading, error } = useGetUserQuery(id, { skip: !validId });

  if (!validId) return <NotFoundPage />;
  if (isLoading) return <p className="status">Загрузка…</p>;
  if (error && 'status' in error && error.status === 404) {
    return <NotFoundPage />;
  }
  if (error || !u) return <p className="status status--error">Не удалось загрузить данные</p>;

  return (
    <section>
      <Link to="/">← Назад к списку</Link>
      <div className="details">
        <img src={u.image} alt="" width={128} height={128} className="avatar" />
        <h1>{u.firstName} {u.lastName}</h1>
        <p>Телефон: {u.phone}</p>
        <p>Возраст: {u.age}</p>
        <p>Адрес: {u.address.address}, {u.address.city}, {u.address.country}</p>
        <p>Компания: {u.company.name}, {u.company.title} ({u.company.department})</p>
        <p>Университет: {u.university}</p>
      </div>
    </section>
  );
}
