import './App.css';
import MainNav from './common/MainNav';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainFooter from './common/MainFooter';
import Inicio from './pages/Inicio';
import Artistas from './pages/Artistas';
import ProductoDetalles from './pages/ProductoDetalles';
import Carrito from './pages/Carrito';
import Clientes from './components/Clientes';
import Categorias from './pages/tablas/Categorias';

function App() {
  return (
    <>{/* Comentario */}
    <BrowserRouter>
    <MainNav />
    <main id="main-content">

    <Routes>
      <Route path="/" element={<Inicio/>} />
      <Route path="/artistas" element={<Artistas />} />
      <Route path="/productodetalles/:idproducto" element={<ProductoDetalles/>} />
      <Route path="/carrito" element={<Carrito/>} />
      <Route path="/clientes" element={<Clientes/>} />
      <Route path="/categorias" element={<Categorias/>} />
    </Routes>

    </main>
    <MainFooter />
    </BrowserRouter>
    </>
  );
}

export default App;
