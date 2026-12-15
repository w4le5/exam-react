import { useAppDispatch, useAppSelector } from '../app/hooks';
import { toggleFavorite } from '../features/favorites/favoritesSlice';
import type { User } from '../api/types';

export function FavoriteButton({ user }: { user: User }) {
  const dispatch = useAppDispatch();
  const isFav = useAppSelector((s) =>
    s.favorites.items.some((u) => u.id === user.id),
  );

  return (
    <button
      type="button"
      className={`fav-btn${isFav ? ' fav-btn--active' : ''}`}
      onClick={() => dispatch(toggleFavorite(user))}
      aria-pressed={isFav}
      title={isFav ? 'Убрать из избранного' : 'В избранное'}
    >
      {isFav ? '★ В избранном' : '☆ В избранное'}
    </button>
  );
}
