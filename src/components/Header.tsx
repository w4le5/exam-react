import { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { useGetMeQuery } from '../api/api';
import { errorStatus } from '../api/errors';
import { logout } from '../features/auth/authSlice';
import { Avatar } from './Avatar';

export function Header() {
  const dispatch = useAppDispatch();
  const token = useAppSelector((s) => s.auth.token);
  const favCount = useAppSelector((s) => s.favorites.items.length);
  const { data: me, error } = useGetMeQuery(undefined, { skip: !token });

  // токен протух или невалиден — выходим, а не показываем полуживую шапку
  useEffect(() => {
    if (errorStatus(error) === 401) dispatch(logout());
  }, [error, dispatch]);

  const handleLogout = () => dispatch(logout());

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
        {token && <NavLink to="/users/new">+ Добавить</NavLink>}
      </nav>
      <div className="header__user">
        {token ? (
          <>
            {me && (
              <>
                <Avatar src={me.image} alt={`${me.firstName} ${me.lastName}`} size={32} />
                <span className="header__username">
                  {me.firstName} {me.lastName}
                </span>
              </>
            )}
            <button type="button" className="btn btn--small" onClick={handleLogout}>
              Выйти
            </button>
          </>
        ) : (
          <NavLink to="/login">Войти</NavLink>
        )}
      </div>
    </header>
  );
}
