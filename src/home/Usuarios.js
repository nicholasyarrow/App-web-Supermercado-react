import React from 'react'
import './../home/Usuarios.css'

export default function Usuarios() {
  return (
    <section id="trabajos">
  <div className="container bg-color-light border-0 rounded-3 p-4 p-md-5">
    <div className="row justify-content-between align-items-center bottommargin-sm">
      <div className="col-lg-7 col-sm-7">
        <div className="heading-block border-bottom-0 mb-3">
            <h2>Cómo unirse a la plataforma</h2>
        </div>
        <p className="text-muted mb-0">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iste reprehenderit fugiat
          quisquam nesciunt. Dicta quis, rem consequuntur est beatae qui.</p>
      </div>
      <div className="col-lg-3 col-sm-5 mt-4 mt-sm-0">
        <div className="bg-white center text-center border">
          <div className="h1">96%</div>
          <h5 className="fw-normal mb-1">De los usuarios nos recomiendan</h5>
        </div>
      </div>
    </div>
    <div className="clear"></div>
    <div className="row justify-content-around">
      <div className="col-lg-3 col-md-4 mt-5">
        <div className="feature-text">
          <div className="h1">1.</div>
          <h3 style={{padding: "10px 8px"}}>Registra tu cuenta.</h3>
        </div>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, consequuntur.</p>
      </div>
      <div className="col-lg-3 col-md-4 mt-5">
        <div className="feature-text">
          <div className="h1">2.</div>
          <h3 style={{padding: "10px 8px"}}>Escoge a tu artista favorito.</h3>
        </div>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Praesentium, veritatis.</p>
      </div>
      <div className="col-lg-3 col-md-4 mt-5">
        <div className="feature-text">
          <div className="h1">3.</div>
          <h3 style={{padding: "10px 8px"}}>Selecciona tu género preferido.</h3>
        </div>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eaque, eius.</p>
      </div>
    </div>
  </div>

</section>
 
  )
}
