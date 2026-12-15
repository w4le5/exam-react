import { useGetUsersQuery } from '../api/api';
import { UserCard } from '../components/UserCard';
import { ErrorMessage, Loader } from '../components/Status';

export function UsersPage() {
  const { data, isError, refetch } = useGetUsersQuery();

  let content;
  if (isError) {
    content = <ErrorMessage onRetry={refetch} />;
  } else if (!data) {
    content = <Loader />;
  } else {
    content = (
      <div className="grid">
        {data.users.map((u) => (
          <UserCard key={u.id} user={u} />
        ))}
      </div>
    );
  }

  return (
    <section>
      <h1>Сотрудники</h1>
      {content}
    </section>
  );
}
