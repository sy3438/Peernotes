import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { FindNotesPage } from './pages/FindNotesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RequestNotesPage } from './pages/RequestNotesPage';
import { UploadNotesPage } from './pages/UploadNotesPage';
import { ViewNotesPage } from './pages/ViewNotesPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<FindNotesPage />} />
          <Route path="/upload" element={<UploadNotesPage />} />
          <Route path="/notes/:noteId" element={<ViewNotesPage />} />
          <Route path="/request" element={<RequestNotesPage />} />
          <Route path="/find" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
