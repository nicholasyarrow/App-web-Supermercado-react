import React, { useEffect, useState } from 'react'
import Productos from '../components/Productos';
import { ApiWebURL } from '../utils';
import perfil from "./../assets/images/perfil.png";

export default function Artistas() {
    const [listaCategorias, setListaCategorias] = useState([]);
    const [categoriaSeleccionda, setCategoriaSeleccionada] = useState([]);

    useEffect(() => {
        leerServicio();
    }, [])

    const leerServicio = () => {
        const rutaServicio = ApiWebURL + "categorias.php";
        fetch(rutaServicio)
            .then(response => response.json())
            .then(data => {
                //console.log(data);
                setListaCategorias(data);
            });
    }

    const seleccionarCategoria = (event, item) => {
        //console.log(item);
        setCategoriaSeleccionada(item);

        var itemsLista = document.querySelectorAll("#lista-categorias li");
        itemsLista.forEach( item => {
            item.classList.remove("active");
        })

        event.currentTarget.classList.add("active");
        //event.currentTarget hace referencia al objeto que recibió el evento
        //classList.add("active") indica que a la lista de clases se está añadiendo 
        //la clase active
    }

    return (
        <section id="artistas" className='pb-5'>
            <div className="container">
                <h2>Supermercado</h2>
                <div className="row">
                <div className="row col-md-6 row-cols-lg-2 row-cols-md-2 row-cols-sm-1 g-2">

                    {listaCategorias.map(item =>
                        <div className="col" key={item.idcategoria} onClick = {(event) => seleccionarCategoria(event, item)}>
                        <div className="card">  
                            <img src={perfil} className="card-img-top" alt="..."/>
                            <div className="card-body">
                            <h5 className="card-title">{item.nombre}</h5>
                            <p className="card-text">{item.descripcion}</p>
                            </div>
                        </div>
                        </div>
                    )}

                </div>

                    <div className="col-md-6">
                        <h3>{categoriaSeleccionda.nombre}</h3>
                        <Productos categoriaProductos = {categoriaSeleccionda.idcategoria} />
                    </div>

                </div>
            </div>
        </section>  
    )
}
