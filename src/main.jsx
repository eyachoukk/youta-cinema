import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { MovieProvider } from './context/MovieContext';
import { FavoritesProvider } from './context/FavoritesContext';

import './styles/variables.css';
import './styles/global.css';
import './styles/navbar.css';
import './styles/home.css';
import './styles/movies.css';
import './styles/movie-card.css';
import './styles/movie-details.css';
import './styles/forms.css';
import './styles/responsive.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MovieProvider>
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </MovieProvider>
    </BrowserRouter>
  </StrictMode>
);
