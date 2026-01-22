import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { WishProvider } from './context';
import { Dashboard, WishDetails } from './pages';

function App() {
  return (
    <BrowserRouter basename="/wishlist-app">
      <WishProvider>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/wish/:id" element={<WishDetails />} />
        </Routes>
      </WishProvider>
    </BrowserRouter>
  );
}

export default App;
