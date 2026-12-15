import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PAGE_SIZE, useGetUsersQuery } from '../api/api';
import type { SortField, SortOrder } from '../api/types';
import { useAppSelector } from '../app/hooks';
import { useDebounce } from '../hooks/useDebounce';
import { UserCard } from '../components/UserCard';
import { Pagination } from '../components/Pagination';
import { Empty, ErrorMessage, Loader } from '../components/Status';

const SORT_FIELDS: SortField[] = ['lastName', 'age'];
const SORT_ORDERS: SortOrder[] = ['asc', 'desc'];

const SORT_OPTIONS = [
  { value: '', label: 'Без сортировки' },
  { value: 'lastName-asc', label: 'Фамилия А→Я' },
  { value: 'lastName-desc', label: 'Фамилия Я→А' },
  { value: 'age-asc', label: 'Возраст ↑' },
  { value: 'age-desc', label: 'Возраст ↓' },
];

function parseSortField(v: string | null): SortField | undefined {
  return SORT_FIELDS.find((f) => f === v);
}
function parseSortOrder(v: string | null): SortOrder | undefined {
  return SORT_ORDERS.find((o) => o === v);
}

export function UsersPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // --- всё состояние списка живёт в URL ---
  const page = Math.max(1, Number.parseInt(searchParams.get('page') ?? '1', 10) || 1);
  const q = searchParams.get('q') ?? '';
  const sortBy = parseSortField(searchParams.get('sortBy'));
  const order = parseSortOrder(searchParams.get('order'));
  const sortValue = sortBy && order ? `${sortBy}-${order}` : '';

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

  // --- поиск с debounce ---
  const [input, setInput] = useState(q);
  const debounced = useDebounce(input.trim(), 400);

  // URL поменялся снаружи (кнопка «Назад») — подтягиваем значение в инпут
  const [prevQ, setPrevQ] = useState(q);
  if (q !== prevQ) {
    setPrevQ(q);
    setInput(q);
  }

  // пользователь перестал печатать — пишем запрос в URL, страницу сбрасываем
  useEffect(() => {
    if (debounced === q) return;
    updateParams({ q: debounced, page: null });
    // реагируем только на новое значение debounce, иначе «Назад» будет перетёрт
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  const handleSort = (value: string) => {
    const [field, ord] = value.split('-');
    updateParams({ sortBy: field ?? null, order: ord ?? null, page: null });
  };

  const handlePage = (p: number) => {
    updateParams({ page: p === 1 ? null : String(p) });
    window.scrollTo({ top: 0 });
  };

  const { data, isError, isFetching, refetch } = useGetUsersQuery({
    page,
    q,
    sortBy,
    order,
  });

  // созданные локально записи — первыми на первой странице без поиска
  const created = useAppSelector((s) => s.created.items);
  const showCreated = page === 1 && !q;

  let content;
  if (isError) {
    content = <ErrorMessage onRetry={refetch} />;
  } else if (!data) {
    content = <Loader />;
  } else {
    const users = showCreated ? [...created, ...data.users] : data.users;
    const totalPages = Math.ceil(data.total / PAGE_SIZE);
    content =
      users.length === 0 && !isFetching ? (
        <Empty>
          Ничего не найдено{q && <> по запросу «{q}»</>}.
        </Empty>
      ) : (
        <>
          <div className={`grid${isFetching ? ' grid--fetching' : ''}`}>
            {users.map((u) => (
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
      <div className="toolbar">
        <input
          type="search"
          className="input"
          placeholder="Поиск по имени…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="Поиск"
        />
        <select
          className="input"
          value={sortValue}
          onChange={(e) => handleSort(e.target.value)}
          aria-label="Сортировка"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      {content}
    </section>
  );
}
