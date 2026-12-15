interface Props {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Страницы">
      <button
        type="button"
        className="btn"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        ← Пред.
      </button>
      <span>
        {page} из {totalPages}
      </span>
      <button
        type="button"
        className="btn"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        След. →
      </button>
    </nav>
  );
}
