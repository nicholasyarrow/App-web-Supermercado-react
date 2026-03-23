import React from "react";
import "./../home/MainBanner.css";
import slide1 from "./../assets/images/banner1.jpg";
import slide2 from "./../assets/images/banner2.jpg";
import slide3 from "./../assets/images/banner3.jpg";
import slide4 from "./../assets/images/banner4.jpg";
import slide5 from "./../assets/images/banner5.jpg";

export default function MainBanner() {
  return (
    <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="Active">

      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide-to="0"
          className="active"
          aria-current="true"
          aria-label="Slide 1"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide-to="1"
          aria-label="Slide 2"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide-to="2"
          aria-label="Slide 3"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide-to="3"
          aria-label="Slide 4"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide-to="4"
          aria-label="Slide 5"
        ></button>
      </div>
      
      <div className="carousel-inner">

        <div className="carousel-item active">
          <img src={slide1} className="d-block w-100" alt="..." />
          <div className="slide1 carousel-caption d-none d-md-block">
            <h1>La mejor plataforma de música en el mundo</h1>
            <p>Únete a la plataforma del futuro</p>
            <button type="button" className="btn btn-primary btn-lg">
              Crear una playlist
            </button>
            <button type="button" className="btn btn-secondary btn-lg">
              Sign In
            </button>
          </div>
        </div>

        <div className="carousel-item">
          <img src={slide2} className="d-block w-100" alt="..." />
          <div className="slide2 carousel-caption d-none d-md-block">
            <h1>La única plataforma de música que también ofrece un supermercado</h1>
            <p>Trabajamos junto a la mejor cadena del Perú: Wong</p>
            <button type="button" className="btn btn-primary btn-lg">
              Crear una playlist
            </button>
            <button type="button" className="btn btn-secondary btn-lg">
              Sign In
            </button>
          </div>
        </div>

        <div className="carousel-item">
          <img src={slide3} className="d-block w-100" alt="..." />
          <div className="slide1 carousel-caption d-none d-md-block">
            <h1>Mejor que Spotify y Apple Music</h1>
            <p>Las estadisticas nos dan la razón</p>
            <button type="button" className="btn btn-primary btn-lg">
              Crear una playlist
            </button>
            <button type="button" className="btn btn-secondary btn-lg">
              Sign In
            </button>
          </div>
        </div>

        <div className="carousel-item">
          <img src={slide4} className="d-block w-100" alt="..." />
          <div className="slide1 carousel-caption d-none d-md-block">
            <h1>Somos aliados de Amazon Music</h1>
            <p>Jeff Bezos es el creador de ambas</p>
            <button type="button" className="btn btn-primary btn-lg">
              Crear una playlist
            </button>
            <button type="button" className="btn btn-secondary btn-lg">
              Sign In
            </button>
          </div>
        </div>

        <div className="carousel-item">
          <img src={slide5} className="d-block w-100" alt="..." />
          <div className="slide1 carousel-caption d-none d-md-block">
            <h1>Los mejores artistas trabajan con nosotros</h1>
            <p>Somos aliados de tu artista favorito</p>
            <button type="button" className="btn btn-primary btn-lg">
              Crear una playlist
            </button>
            <button type="button" className="btn btn-secondary btn-lg">
              Sign In
            </button>
          </div>
        </div>

      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}
