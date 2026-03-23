import React from 'react'
import './../home/Famosos.css'
import proyecto1 from "./../assets/images/proyect1.jpg"
import proyecto2 from "./../assets/images/proyect2.jpg"
import proyecto3 from "./../assets/images/proyect3.jpg"
import proyecto4 from "./../assets/images/proyect4.jpg"
import proyecto5 from "./../assets/images/proyect5.jpg"
import proyecto6 from "./../assets/images/proyect6.jpg"

export default function famosos() {
  return (
    <div id="artistas" className="section border-0 bg-transparent mb-1">
  <div className="container">
    <div className="row justify-content-between align-items-end">
      <div style={{margin: '15px 0px'}} className="col-md-7">
        <div className="heading-block border-bottom-0 mb-3">
          <h2>¿Preparado para ampliar tus gustos? <br /> Explora nuevos artistas</h2>
        </div>
        <p className="text-muted mb-0">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iste reprehenderit fugiat
          quisquam nesciunt. Dicta quis, rem consequuntur est beatae qui.</p>
      </div>

      <div style={{margin: '15px 0px'}} className="col-md-5 d-flex flex-row justify-content-md-end mt-4 mt-md-0">
        <div className="dropdown">
          <a className="dropdown-toggle button button-border button-rounded ls0 fw-semibold nott btn" href="#" role="button"
            data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
            Todos los artistas
          </a>
          <div className="dropdown-menu">
            <a className="dropdown-item" href="#">+ Tech &amp; Innovations</a>
            <a className="dropdown-item" href="#">+ Art</a>
            <a className="dropdown-item" href="#">+ Travel</a>
            <a className="dropdown-item" href="#">+ Music</a>
            <a className="dropdown-item" href="#">+ Gadgets</a>
            <a className="dropdown-item" href="#">+ Fashion</a>
          </div>
        </div>
        <div className="dropdown">
          <a className="dropdown-toggle button button-border button-rounded ls0 fw-semibold nott btn" href="#" role="button"
            data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
            Más buscados
          </a>
          <div className="dropdown-menu">
            <a className="dropdown-item" href="#">Recent Projects</a>
            <a className="dropdown-item" href="#">Popular Projects</a>
            <a className="dropdown-item" href="#">Ending Soon</a>
          </div>
        </div>
      </div>
    </div>

    <div className="row">

      <div className="col-lg-4 col-sm-6 mb-4">
        <div className="i-products">
          <div className="products-image">
          <img src={proyecto1} className="d-block w-100" alt="..." />
            <span className="badge">Gadgets</span>
          </div>
          <div className="products-desc">
            <h3>The Weeknd</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi blanditiis dolores atque aut temporibus mollitia? Quibusdam, similique. Labore, ipsum ipsam?</p>
            <div className="clear"></div>
            <ul className="skills">
              <li data-percent="73">
                <span className="d-flex justify-content-between w-100">
                  <span className="counter"><span data-from="0" data-to="73" data-refresh-interval="10"
                      data-speed="2000"></span><strong>93%</strong> Recomendado</span>
                  <span className="counter"><span data-from="0" data-to="20" data-refresh-interval="3"
                      data-speed="1200"></span>20 Days in top 10</span>
                </span>
                <div className="progress"></div>
              </li>
            </ul>
            <div className="products-hoverlays">
              <span className="products-location"><i className="icon-map-marker1"></i> Toronto, Canadá</span>
              <ul className="list-group-flush my-3 mb-0">
                <li className="list-group-item"><strong>12,32,139</strong> Seguidores</li>
                <li className="list-group-item"><strong>93</strong> Hits</li>
                <li className="list-group-item"><strong>345</strong> Canciones</li>
                <li className="list-group-item"><strong>5</strong> Albumes</li>
              </ul>
              <div className="product-user d-flex align-items-center mt-4">
                <span>By Jackson Pot</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-sm-6 mb-4">
        <div className="i-products">
          <div className="products-image">
            <a routerLink="/coldplay">
            <img src={proyecto2} className="d-block w-100" alt="..." />
            <span className="badge">Lights</span>
          </a>
          </div>
          <div className="products-desc">
            <h3> Coldplay</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Id quidem laudantium reiciendis quis, cupiditate sequi dolore ex rerum commodi hic.</p>
            <div className="clear"></div>
            <ul className="skills">
              <li data-percent="85">
                <span className="d-flex justify-content-between w-100">
                  <span className="counter"><span data-from="0" data-to="85" data-refresh-interval="10"
                      data-speed="2000"></span><strong>85%</strong> Recomendado</span>
                  <span className="counter"><span data-from="0" data-to="11" data-refresh-interval="3"
                      data-speed="1200"></span>11 Days in top 10</span>
                </span>
                <div className="progress"></div>
              </li>
            </ul>
            <div className="products-hoverlays">
              <span className="products-location"><i className="icon-map-marker1"></i>Londres, Reino Unido</span>
              <ul className="list-group-flush my-3 mb-0">
                <li className="list-group-item"><strong>7,17,187</strong> Seguidores</li>
                <li className="list-group-item"><strong>108</strong> Hits</li>
                <li className="list-group-item"><strong>248</strong> Canciones</li>
                <li className="list-group-item"><strong>8</strong> Albumes</li>
              </ul>
              <div className="product-user d-flex align-items-center mt-4">
                <span>By Hanson Deck</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-sm-6 mb-4">
        <div className="i-products">
          <div className="products-image">
          <img src={proyecto3} className="d-block w-100" alt="..." />
            <span className="badge">Travel</span>
          </div>
          <div className="products-desc">
            <h3>Justin Bieber</h3>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vero quia repellat ab qui vitae pariatur tempore quos veritatis ducimus tenetur?</p>
            <div className="clear"></div>
            <ul className="skills">
              <li data-percent="89">
                <span className="d-flex justify-content-between w-100">
                  <span className="counter"><span data-from="0" data-to="89" data-refresh-interval="10"
                      data-speed="2000"></span><strong>89%</strong> Recomendado</span>
                  <span className="counter"><span data-from="0" data-to="19" data-refresh-interval="3"
                      data-speed="1200"></span>19 Days in top 10</span>
                </span>
                <div className="progress"></div>
              </li>
            </ul>
            <div className="products-hoverlays">
              <span className="products-location"><i className="icon-map-marker1"></i> St. Joseph's Hospital, London, Canadá</span>
              <ul className="list-group-flush my-3 mb-0">
                <li className="list-group-item"><strong>18,79,673</strong> Seguidores</li>
                <li className="list-group-item"><strong>104</strong> Hits</li>
                <li className="list-group-item"><strong>189</strong> Canciones</li>
                <li className="list-group-item"><strong>3</strong> Albumes</li>
              </ul>
              <div className="product-user d-flex align-items-center mt-4">
                <span>By Eleanor Fant</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-sm-6 mb-4">
        <div className="i-products">
          <div className="products-image">
          <img src={proyecto4} className="d-block w-100" alt="..." />
            <span className="badge">Fashion</span>
          </div>
          <div className="products-desc">
            <h3>Maná</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum, pariatur distinctio! Et facilis optio ad rerum ducimus ipsa assumenda eius!</p>
            <div className="clear"></div>
            <ul className="skills">
              <li data-percent="92">
                <span className="d-flex justify-content-between w-100">
                  <span className="counter"><span data-from="0" data-to="92" data-refresh-interval="10"
                      data-speed="2000"></span><strong>92%</strong> Recomendado</span>
                  <span className="counter"><span data-from="0" data-to="16" data-refresh-interval="3"
                      data-speed="1200"></span>16 Days in top 10</span>
                </span>
                <div className="progress"></div>
              </li>
            </ul>
            <div className="products-hoverlays">
              <span className="products-location"><i className="icon-map-marker1"></i> Guadalajara, México</span>
              <ul className="list-group-flush my-3 mb-0">
                <li className="list-group-item"><strong>6,43,769</strong> Seguidores</li>
                <li className="list-group-item"><strong>61</strong> Hits</li>
                <li className="list-group-item"><strong>597</strong> Canciones</li>
                <li className="list-group-item"><strong>12</strong> Albumes</li>
              </ul>
              <div className="product-user d-flex align-items-center mt-4">
                <span>By Giles Posture</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-sm-6 mb-4">
        <div className="i-products">
          <div className="products-image">
          <img src={proyecto5} className="d-block w-100" alt="..." />
            <span className="badge">Music</span>
          </div>
          <div className="products-desc">
            <h3>Franco De Vita</h3>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sapiente a voluptatibus sit doloribus. Quas placeat et consequatur animi sequi a.</p>
            <div className="clear"></div>
            <ul className="skills">
              <li data-percent="100">
                <span className="d-flex justify-content-between w-100">
                  <span className="counter"><span data-from="0" data-to="100" data-refresh-interval="10"
                      data-speed="2000"></span><strong>78%</strong> Recomendado</span>
                  <span className="counter"><span data-from="0" data-to="7" data-refresh-interval="3"
                      data-speed="1200"></span>7 Days in top 10</span>
                </span>
                <div className="progress"></div>
              </li>
            </ul>
            <div className="products-hoverlays">
              <span className="products-location"><i className="icon-map-marker1"></i> Caracas, Venezuela</span>
              <ul className="list-group-flush my-3 mb-0">
                <li className="list-group-item"><strong>4,56,732</strong> Seguidores</li>
                <li className="list-group-item"><strong>53</strong> Hits</li>
                <li className="list-group-item"><strong>147</strong> Canciones</li>
                <li className="list-group-item"><strong>7</strong> Albumes</li>
              </ul>
              <div className="product-user d-flex align-items-center mt-4">
                <span> By Alan Fresco</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-sm-6 mb-4">
        <div className="i-products">
          <div className="products-image">
          <img src={proyecto6} className="d-block w-100" alt="..." />
            <span className="badge">Travel</span>
          </div>
          <div className="products-desc">
            <h3>Elton John</h3>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aperiam, reprehenderit. Repudiandae deserunt aspernatur soluta iusto omnis asperiores enim quisquam atque.</p>
            <div className="clear"></div>
            <ul className="skills">
              <li data-percent="80">
                <span className="d-flex justify-content-between w-100">
                  <span className="counter"><span data-from="0" data-to="73" data-refresh-interval="10"
                      data-speed="2000"></span><strong>73%</strong> Recomendado</span>
                  <span className="counter"><span data-from="0" data-to="28" data-refresh-interval="3"
                      data-speed="1200"></span>28 Days in top 10</span>
                </span>
                <div className="progress"></div>
              </li>
            </ul>
            <div className="products-hoverlays">
              <span className="products-location"><i className="icon-map-marker1"></i>Pinner, Reino Unido</span>
              <ul className="list-group-flush my-3 mb-0">
                <li className="list-group-item"><strong>$14,78,937</strong> Pledged</li>
                <li className="list-group-item"><strong>164</strong> Partcipants</li>
                <li className="list-group-item"><strong>472</strong> Contributions</li>
                <li className="list-group-item"><strong>9</strong> days remaining</li>
              </ul>
              <div className="product-user d-flex align-items-center mt-4">
                <span>By Hilary Ouse</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
  )
}
