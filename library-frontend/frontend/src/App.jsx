import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import AddBookPage from "./pages/AddBookPage";
import BookDetailPage from "./pages/BookDetailPage";
import BookListPage from "./pages/BookListPage";
import EditBookPage from "./pages/EditBookPage";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="container app-container main-content">
          <Routes>
            <Route element={<BookListPage />} path="/" />
            <Route element={<AddBookPage />} path="/add" />
            <Route element={<EditBookPage />} path="/edit/:id" />
            <Route element={<BookDetailPage />} path="/books/:id" />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
