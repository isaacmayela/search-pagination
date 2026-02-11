import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SearchWithCursorPagination } from './components/SearchWithCursorPagination';
import { LotsPage } from './components/LotsPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<SearchWithCursorPagination />} />
          <Route path="/lots/:articleId" element={<LotsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
