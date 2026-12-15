import type { ReactNode } from 'react';

export function Loader() {
  return (
    <div className="status" role="status">
      <span className="spinner" aria-hidden="true" />
      Загрузка…
    </div>
  );
}

export function ErrorMessage({
  text = 'Не удалось загрузить данные.',
  onRetry,
}: {
  text?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="status status--error" role="alert">
      <p>{text}</p>
      {onRetry && (
        <button type="button" className="btn" onClick={onRetry}>
          Повторить
        </button>
      )}
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="status status--empty">{children}</div>;
}
