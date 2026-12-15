import { Link, NavLink } from 'react-router-dom';
import { useAppSelector } from '../app/hooks';

export function Header() {
  const favCount = useAppSelector((s) => s.favorites.items.length);

  return (
    <header className="header">
      <Link to="/" className="header__logo">
        Сотрудники
      </Link>
      <nav className="header__nav">
        <NavLink to="/" end>
          Список
        </NavLink>
        <NavLink to="/favorites">
          Избранное <span className="badge">{favCount}</span>
        </NavLink>
      </nav>
    </header>
  );
}
