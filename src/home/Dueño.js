import React from 'react'
import './../home/Dueño.css'
import amazon from "./../assets/images/pamazon.svg"
import credit from "./../assets/images/credit.jpg"
import cnn from "./../assets/images/cnn.svg"
import google from "./../assets/images/google.svg"
import linkedin from "./../assets/images/linkedin.svg"
import netflix from "./../assets/images/netflix.svg"
import slack from "./../assets/images/slack.svg"
import vimeo from "./../assets/images/vimeo.svg"
import jetblue from "./../assets/images/jetblue.svg"
import github from "./../assets/images/github.svg"

export default function Dueño() {
  return (
    <section id="usuarios">
  <div className="section m-0">
    <div className="container center txtcenter">
      <h3 className="center mb-5">Conoce al creador de la plataforma y a nuestros asociados.</h3>
      <div
        className="row g-0 align-items-center p-4 bg-white rounded overflow-hidden flex-md-row shadow-sm position-relative mx-auto">
        <div className="col p-4 d-flex flex-column center">
          <div className="txtcenter">
            <h3 className="mb-0">Jeff Bezos</h3>
            <p className="text-black-50">Amazon Inc.</p>

            <p className="">Effrey Preston Bezos es un empresario y magnate estadounidense, fundador de la empresa de venta en línea Amazon de la cual posee el 7%.​En 2015 fue el quinto hombre más rico del mundo, y en 2017 alcanzó el primer puesto de la lista Forbes.​</p>
          </div>
          
          
          <img src={amazon} alt=""  width="500"/>
        </div>
        <div className="col-auto">
        <img src={credit} alt="" width="400"/>
        </div>
      </div>
      <div className="row justify-content-center align-items-center mx-auto mt-5">
        <div className="col center"><img src={amazon} alt="" width="100"/></div>
        <div className="col center"><img src={cnn} alt="" width="100"/></div>
        <div className="col center"><img src={google} alt="" width="100"/></div>
        <div className="col center"><img src={linkedin} alt="" width="100"/></div>
      </div>
      <div className="row justify-content-center align-items-center mx-auto mt-3">
        <div className="col center"><img src={netflix} alt="" width="100"/></div>
        <div className="col center"><img src={slack} alt="" width="100"/></div>
        <div className="col center"><img src={vimeo} alt="" width="100"/></div>
        <div className="col center"><img src={jetblue} alt="" width="100"/></div>
        <div className="col center"><img src={github} alt="" width="100"/></div>
      </div>
    </div>
  </div>
</section>
  )
}
