import { createRoot } from 'react-dom/client';
import './index.css';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import HomePage from './pages/HomePage.jsx';
import { LazyMotion, domMax } from "framer-motion";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route element={
        <LazyMotion features={domMax}>
          <App />
        </LazyMotion>
      } >
        <Route path='/' element={<HomePage />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
