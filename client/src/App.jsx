import { Routes, Route } from 'react-router-dom';
import HomePage    from './pages/HomePage.jsx';
import SuccessPage from './pages/SuccessPage.jsx';
import FailurePage from './pages/FailurePage.jsx';
import AdminPage   from './pages/AdminPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/"        element={<HomePage />} />
      <Route path="/success" element={<SuccessPage />} />
      <Route path="/failure" element={<FailurePage />} />
      <Route path="/admin"   element={<AdminPage />} />
    </Routes>
  );
}
