import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Navigate, useLocation } from 'react-router-dom';
import { useLoginMutation } from '../api/api';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { setToken } from '../features/auth/authSlice';

const schema = z.object({
  username: z.string().trim().min(1, 'Введите логин'),
  password: z.string().min(1, 'Введите пароль'),
});

type LoginForm = z.infer<typeof schema>;

function getFrom(state: unknown): string {
  if (typeof state === 'object' && state !== null && 'from' in state && typeof state.from === 'string') {
    return state.from;
  }
  return '/';
}

export function LoginPage() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const token = useAppSelector((s) => s.auth.token);
  const [login] = useLoginMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(schema) });

  // уже вошли (или только что вошли) — уходим туда, откуда пришли
  if (token) return <Navigate to={getFrom(location.state)} replace />;

  const onSubmit = async (values: LoginForm) => {
    try {
      const res = await login(values).unwrap();
      dispatch(setToken(res.accessToken));
      // редирект сделает <Navigate> выше после обновления токена
    } catch (e) {
      const status = typeof e === 'object' && e !== null && 'status' in e ? e.status : undefined;
      setError('root', {
        message:
          status === 400 || status === 401
            ? 'Неверный логин или пароль'
            : 'Не удалось войти, попробуйте ещё раз',
      });
    }
  };

  return (
    <section className="form-page">
      <h1>Вход</h1>
      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label className="field">
          <span>Логин</span>
          <input className="input" autoComplete="username" {...register('username')} />
          {errors.username && <span className="field__error">{errors.username.message}</span>}
        </label>
        <label className="field">
          <span>Пароль</span>
          <input
            className="input"
            type="password"
            autoComplete="current-password"
            {...register('password')}
          />
          {errors.password && <span className="field__error">{errors.password.message}</span>}
        </label>
        {errors.root && (
          <p className="form__error" role="alert">
            {errors.root.message}
          </p>
        )}
        <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
          {isSubmitting ? 'Входим…' : 'Войти'}
        </button>
        <p className="muted">Тестовый пользователь: emilys / emilyspass</p>
      </form>
    </section>
  );
}
