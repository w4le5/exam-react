import { Link, useLocation } from 'react-router-dom';
import type { User } from '../api/types';
import { FavoriteButton } from './FavoriteButton';
import { Avatar } from './Avatar';

export function UserCard({ user }: { user: User }) {
  const location = useLocation();

  return (
    <article className="card">
      {/* запоминаем адрес списка, чтобы «Назад к списку» вернул ту же страницу/поиск */}
      <Link
        to={`/users/${user.id}`}
        state={{ from: location.pathname + location.search }}
        className="card__link"
      >
        <Avatar src={user.image} alt={`${user.firstName} ${user.lastName}`} />
        <h3 className="card__name">
          {user.firstName} {user.lastName}
        </h3>
        <p className="card__title">{user.company.title}</p>
        <p className="card__dept">{user.company.department}</p>
        <p className="card__email">{user.email}</p>
      </Link>
      <FavoriteButton user={user} />
    </article>
  );
}
