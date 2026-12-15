import { Link } from 'react-router-dom';
import { useGetUsersQuery } from '../api/api';

export function UsersPage() {
  const { data, isLoading, isError } = useGetUsersQuery();

  if (isLoading) return <p className="status">Загрузка…</p>;
  if (isError || !data) return <p className="status status--error">Не удалось загрузить данные</p>;

  return (
    <section>
      <h1>Сотрудники</h1>
      <div className="grid">
        {data.users.map((u) => (
          <Link key={u.id} to={`/users/${u.id}`} className="card">
            <img src={u.image} alt="" width={96} height={96} className="avatar" />
            <h3>{u.firstName} {u.lastName}</h3>
            <p>{u.company.title}</p>
            <p>{u.company.department}</p>
            <p>{u.email}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
