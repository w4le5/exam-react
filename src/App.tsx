import { Link, Route, Routes } from 'react-router-dom';
import { UsersPage } from './pages/UsersPage';
import { UserPage } from './pages/UserPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <>
      <header className="header">
        <Link to="/" className="header__logo">Сотрудники</Link>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<UsersPage />} />
          <Route path="/users/:id" element={<UserPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}
