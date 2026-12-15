import { Link, NavLink } from 'react-router-dom';

export function Header() {
  return (
    <header className="header">
      <Link to="/" className="header__logo">
        Сотрудники
      </Link>
      <nav className="header__nav">
        <NavLink to="/" end>
          Список
        </NavLink>
      </nav>
    </header>
  );
}
