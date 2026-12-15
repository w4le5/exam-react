import { Link, useLocation, useParams } from 'react-router-dom';
import { useGetUserQuery } from '../api/api';
import { isNotFound } from '../api/errors';
import type { User } from '../api/types';
import { useAppSelector } from '../app/hooks';
import { Avatar } from '../components/Avatar';
import { FavoriteButton } from '../components/FavoriteButton';
import { ErrorMessage, Loader } from '../components/Status';
import { NotFound } from './NotFoundPage';

function BackLink() {
  const location = useLocation();
  const state: unknown = location.state;
  const from =
    typeof state === 'object' && state !== null && 'from' in state && typeof state.from === 'string'
      ? state.from
      : '/';
  return (
    <Link to={from} className="back-link">
      ← Назад к списку
    </Link>
  );
}

function Row({ label, value }: { label: string; value: string | number }) {
  return (
    <>
      <dt>{label}</dt>
      <dd>{value === '' ? '—' : value}</dd>
    </>
  );
}

function UserDetails({ user }: { user: User }) {
  const { address: a, company: c } = user;
  const address = [a.address, a.city, a.state, a.postalCode, a.country]
    .filter(Boolean)
    .join(', ');

  return (
    <article className="details">
      <div className="details__head">
        <Avatar src={user.image} alt={`${user.firstName} ${user.lastName}`} size={128} />
        <div>
          <h1>
            {user.firstName} {user.lastName}
          </h1>
          <p className="muted">
            {c.title} · {c.department}
          </p>
          <FavoriteButton user={user} />
        </div>
      </div>
      <dl className="details__list">
        <Row label="Email" value={user.email} />
        <Row label="Телефон" value={user.phone} />
        <Row label="Возраст" value={user.age} />
        <Row label="Адрес" value={address} />
        <Row label="Компания" value={c.name} />
        <Row label="Должность" value={c.title} />
        <Row label="Отдел" value={c.department} />
        <Row label="Университет" value={user.university} />
      </dl>
    </article>
  );
}

export function UserPage() {
  const { id: rawId } = useParams();
  const id = Number(rawId);
  const validId = Number.isInteger(id) && id > 0;

  // сначала ищем среди созданных локально (на сервере их нет)
  const createdUser = useAppSelector((s) =>
    s.created.items.find((u) => u.id === id),
  );

  const { data, error, isLoading, isError, refetch } = useGetUserQuery(id, {
    skip: !validId || Boolean(createdUser),
  });

  let content;
  if (createdUser) content = <UserDetails user={createdUser} />;
  else if (!validId || isNotFound(error)) content = <NotFound text="Сотрудник не найден" />;
  else if (isError) content = <ErrorMessage onRetry={refetch} />;
  else if (isLoading || !data) content = <Loader />;
  else content = <UserDetails user={data} />;

  return (
    <section>
      <BackLink />
      {content}
    </section>
  );
}
