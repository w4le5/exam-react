import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { useAddUserMutation } from '../api/api';
import type { User } from '../api/types';
import { useAppDispatch } from '../app/hooks';
import { addCreated } from '../features/created/createdSlice';

const DEPARTMENTS = [
  'Accounting',
  'Business Development',
  'Engineering',
  'Human Resources',
  'Legal',
  'Marketing',
  'Product Management',
  'Research and Development',
  'Sales',
  'Services',
  'Support',
  'Training',
] as const;

const schema = z.object({
  firstName: z.string().trim().min(1, 'Укажите имя'),
  lastName: z.string().trim().min(1, 'Укажите фамилию'),
  email: z.string().trim().min(1, 'Укажите email').pipe(z.email('Неверный формат email')),
  age: z
    .number({ error: 'Укажите возраст' })
    .int('Возраст — целое число')
    .min(18, 'Не младше 18')
    .max(70, 'Не старше 70'),
  department: z.enum(DEPARTMENTS, { error: 'Выберите отдел' }),
});

type CreateForm = z.infer<typeof schema>;

export function CreateUserPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [addUser] = useAddUserMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateForm>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: CreateForm) => {
    try {
      const res = await addUser({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        age: values.age,
        company: { department: values.department },
      }).unwrap();

      // Сервер всегда отдаёт один и тот же id и ничего не сохраняет,
      // поэтому даём локальный уникальный id и дополняем недостающие поля.
      const user: User = {
        id: Date.now(),
        firstName: res.firstName,
        lastName: res.lastName,
        email: res.email,
        age: res.age,
        phone: '',
        image: '',
        university: '',
        address: { address: '', city: '', state: '', postalCode: '', country: '' },
        company: { department: res.company.department, name: '', title: 'Новый сотрудник' },
      };
      dispatch(addCreated(user));
      navigate('/');
    } catch {
      setError('root', { message: 'Не удалось сохранить, попробуйте ещё раз' });
    }
  };

  const err = (msg?: string) => msg && <span className="field__error">{msg}</span>;

  return (
    <section className="form-page">
      <h1>Новый сотрудник</h1>
      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label className="field">
          <span>Имя</span>
          <input className="input" {...register('firstName')} />
          {err(errors.firstName?.message)}
        </label>
        <label className="field">
          <span>Фамилия</span>
          <input className="input" {...register('lastName')} />
          {err(errors.lastName?.message)}
        </label>
        <label className="field">
          <span>Email</span>
          <input className="input" type="email" {...register('email')} />
          {err(errors.email?.message)}
        </label>
        <label className="field">
          <span>Возраст</span>
          <input
            className="input"
            type="number"
            inputMode="numeric"
            {...register('age', { valueAsNumber: true })}
          />
          {err(errors.age?.message)}
        </label>
        <label className="field">
          <span>Отдел</span>
          <select className="input" defaultValue="" {...register('department')}>
            <option value="" disabled>
              — выберите —
            </option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          {err(errors.department?.message)}
        </label>
        {errors.root && (
          <p className="form__error" role="alert">
            {errors.root.message}
          </p>
        )}
        <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
          {isSubmitting ? 'Сохраняем…' : 'Создать'}
        </button>
      </form>
    </section>
  );
}
