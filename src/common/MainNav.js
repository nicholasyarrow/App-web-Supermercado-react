import React from 'react'
import { Link } from 'react-router-dom'
import './../common/MainNav.css'
import logo from './../assets/images/logoo.png';


export default function MainNav() {
  return (
  <header id="header" className="header-size-custom" data-sticky-shrink="false">
  <div id="header-wrap">
    <div className="container">
      <div className="header-row top-search-parent">

        <div id="logo">
          <a href="index.html" className="standard-logo"><img src={logo} /> </a>
        </div>
        <div className="header-misc">

          <a href="#modal-register" data-lightbox="inline"
            className="button button-small fw-semibold button-border button-rounded ls0 fw-medium nott">Start A Campaign</a>
        
        </div>


        <nav className="navbar navbar-expand-lg sticky-top">
          <ul className="menu-container">
            <li className="current menu-item"><a className="menu-link" href="/">
                <div>Home</div>
              </a></li>
              <li className="menu-item">
                <Link className="menu-link" to="/Artistas">Supermercado</Link>
              </li>
              <li className="menu-item">
                <Link className="menu-link" to="/clientes">Albumes</Link>
              </li>
              <li className="menu-item">
                <Link className="menu-link" to="/categorias">Artistas</Link>
              </li>
            <li className="menu-item"><a className="menu-link" href="#trabajos">
                Unirse
              </a></li>
            <li className="menu-item"><a className="menu-link" href="#artistas">
                Explora
              </a></li>
            <li className="menu-item"><a className="menu-link" href="#usuarios">
                Creador
              </a></li>
              <li className="menu-item"><a className="menu-link" href="#albumes">
                Contacto
              </a></li>

            <li className="menu-item sub-menu"><a className="menu-link" href="/">
                <div>Login</div>
              </a>
            </li>
          </ul>
        </nav>
        
        <ul className="navbar-nav mb-2 mb-lg-0">
                <li className="nav-item">
                            <Link className="nav-link" to="/carrito"><i className="btnCarrito carrito bi bi-cart3"></i></Link>
                </li>
        </ul>

      </div>
    </div>
  </div>
  
</header>
  )
}
