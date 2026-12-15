import { Link } from 'react-router-dom';
import { useAppSelector } from '../app/hooks';
import { UserCard } from '../components/UserCard';
import { Empty } from '../components/Status';

export function FavoritesPage() {
  const items = useAppSelector((s) => s.favorites.items);

  return (
    <section>
      <h1>Избранное</h1>
      {items.length === 0 ? (
        <Empty>
          В избранном пусто. <Link to="/">Перейти к списку</Link>
        </Empty>
      ) : (
        <div className="grid">
          {items.map((u) => (
            <UserCard key={u.id} user={u} />
          ))}
        </div>
      )}
    </section>
  );
}
