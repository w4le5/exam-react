import { Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';
import { UsersPage } from './pages/UsersPage';
import { UserPage } from './pages/UserPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <>
      <Header />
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
