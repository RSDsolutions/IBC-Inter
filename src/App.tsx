/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Servicios from './pages/Servicios';
import Capacitaciones from './pages/Capacitaciones';
import Casos from './pages/Casos';
import Blog from './pages/Blog';
import Post from './pages/Post';
import Contacto from './pages/Contacto';
import Nosotros from './pages/Nosotros';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/capacitaciones" element={<Capacitaciones />} />
          <Route path="/casos" element={<Casos />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/post-1" element={<Post />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/nosotros" element={<Nosotros />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
