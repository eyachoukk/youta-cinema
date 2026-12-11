import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import FlashMessage from './components/FlashMessage';
import Home from './pages/Home';
import Movies from './pages/Movies';
import MovieDetails from './pages/MovieDetails';
import AddMovie from './pages/AddMovie';
import EditMovie from './pages/EditMovie';
import Favorites from './pages/Favorites';
import NotFound from './pages/NotFound';

export default function App() {
  const location = useLocation();

  return (
    <div className="app">
      <a href="#contenu" className="skip-link">Aller au contenu</a>
      <ScrollToTop />
      <Navbar />
      <FlashMessage />

      {/* La clé relance l'animation d'entrée à chaque changement de page */}
      <main id="contenu" className="page-enter" key={location.pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/films" element={<Movies />} />
          <Route path="/films/ajouter" element={<AddMovie />} />
          <Route path="/films/modifier/:id" element={<EditMovie />} />
          <Route path="/films/:id" element={<MovieDetails />} />
          <Route path="/favoris" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
