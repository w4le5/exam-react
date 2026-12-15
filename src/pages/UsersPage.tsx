import { useSearchParams } from 'react-router-dom';
import { PAGE_SIZE, useGetUsersQuery } from '../api/api';
import { UserCard } from '../components/UserCard';
import { Pagination } from '../components/Pagination';
import { ErrorMessage, Loader } from '../components/Status';

export function UsersPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // номер страницы живёт в URL
  const page = Math.max(1, Number.parseInt(searchParams.get('page') ?? '1', 10) || 1);

  const updateParams = (patch: Record<string, string | null>) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const [key, value] of Object.entries(patch)) {
        if (value === null || value === '') next.delete(key);
        else next.set(key, value);
      }
      return next;
    });
  };

  const handlePage = (p: number) => {
    updateParams({ page: p === 1 ? null : String(p) });
    window.scrollTo({ top: 0 });
  };

  const { data, isError, isFetching, refetch } = useGetUsersQuery({ page });

  let content;
  if (isError) {
    content = <ErrorMessage onRetry={refetch} />;
  } else if (!data) {
    content = <Loader />;
  } else {
    const totalPages = Math.ceil(data.total / PAGE_SIZE);
    content = (
      <>
        <div className={`grid${isFetching ? ' grid--fetching' : ''}`}>
          {data.users.map((u) => (
            <UserCard key={u.id} user={u} />
          ))}
        </div>
        <Pagination page={page} totalPages={totalPages} onChange={handlePage} />
      </>
    );
  }

  return (
    <section>
      <h1>Сотрудники</h1>
      {content}
    </section>
  );
}
