import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { ApiWebURL } from '../utils';
import './../components/Productos.css'

export default function Productos(props) {
  const [listaProductos, setListaProductos] = useState([]);

  //console.log(props)
  useEffect(() => {
    leerServicio(props.categoriaProductos);
  }, [props.categoriaProductos]);

  const leerServicio = async(idcategoria) => {
    const rutaServicio = ApiWebURL + "productos.php?idcategoria=" + idcategoria;
    /*
    fetch(rutaServicio)
      .then((response) => response.json())
      .then((data) => {
        //console.log(data);
        setListaProductos(data);
      });
      */

      const response = await fetch(rutaServicio);
        const data = await response.json();
        setListaProductos(data);
  }

  const agregarCarrito = (item) => {
    item.cantidad = 1;
    console.log(item);
    let carrito = [];

    if(sessionStorage.getItem("carrito")){
        carrito = JSON.parse(sessionStorage.getItem("carrito"));
        let index = -1;
        for(let i=0 ; i<carrito.length; i++){
            let itemsCarrito = carrito[i];
            if(itemsCarrito.idproducto === item.idproducto){
                index = i;
                break;
            }
        }

        if(index === -1){
            carrito.push(item);//Así se agrega un elemento a un arreglo
            sessionStorage.setItem("carrito",JSON.stringify(carrito));
        }
        else{
            let iCarrito = carrito[index]
            iCarrito.cantidad++
            carrito[index] = iCarrito;
            sessionStorage.setItem("carrito",JSON.stringify(carrito));
        }

    }
    
    else{
        carrito.push(item);//Así se agrega un elemento a un arreglo
        sessionStorage.setItem("carrito",JSON.stringify(carrito));
    }

}

  const dibujarTabla = () => {
    return (
      <table className="table">
        <thead>
          <tr>
            <th>Código</th>
            <th>Producto</th>
            <th className="text-end">Precio S/</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {listaProductos.map((item) => (
            <tr key={item.idproducto}>
              <td>{item.idproducto}</td>
              <td>{item.nombre}</td>
              <td className="text-end">
              <span className="precio-lista">  
                    {item.preciorebajado !== "0"
                      ? "S/" + parseFloat(item.precio).toFixed(2)
                      : ""}
                </span>
                {" "}S/{item.preciorebajado === "0"
                    ? parseFloat(item.precio).toFixed(2)
                    : parseFloat(item.preciorebajado).toFixed(2)}
              </td>

              <i className="btnCarrito bi bi-cart3" title='Añadir al carrito'
               onClick={()=> agregarCarrito(item)}></i>

              <Link to={"/productodetalles/" + item.idproducto}></Link>
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  return (
    <>
      <ul className="nav nav-tabs" id="myTab" role="tablist">
        
          <button
            className="nav-link"
            id="profile-tab"
            data-bs-toggle="tab"
            data-bs-target="#profile-tab-pane"
            type="button"
            role="tab"
            aria-controls="profile-tab-pane"
            aria-selected="false"
          >
            <i className="bi bi-list-columns-reverse"></i>
          </button>
        
      </ul>
      <div className="tab-content" id="myTabContent">
        <div
          className="tab-pane fade"
          id="profile-tab-pane"
          role="tabpanel"
          aria-labelledby="profile-tab"
          tabIndex="0"
        >
          {dibujarTabla()}
        </div>
      </div>
    </>
  )
}
