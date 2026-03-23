import React, { useEffect, useState } from 'react'
import './Clientes.css'

export default function Clientes() {
    const [listaClientes, setListaClientes] = useState([]);
    const [datos, setDatos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [textoBuscar, setTextoBuscar] = useState("");

    useEffect(() => {
        leerServicio();
    }, [])

    const leerServicio = () => {
        const rutaServicio = "https://programacionweb2yarrow.000webhostapp.com/albumes.php";
        fetch(rutaServicio)
            .then(response => response.json())
            .then(data => {
                //console.log(data);
                setListaClientes(data);
                setDatos(data);
                setCargando(false);
            });
        let encabezadosClientes = document.querySelectorAll("#clientes-encabezado th");
        encabezadosClientes.forEach(item =>{
            item.addEventListener("click", () => seleccionarEncabezado())
        })
    }
    const seleccionarEncabezado = () => {
        console.log("hola");
    }

    const dibujarTabla = () => {
        return(
            <table className="table">
                    <thead id='clientes-encabezado'>
                        <tr>
                            <th campo="idcliente">Artista</th>
                            <th campo="empresa">Albúm</th>
                            <th campo="pais">N° Canciones</th>
                            <th campo="ciudad">Fecha</th>
                            <th campo="direccion">Duración</th>
                            <th campo="telefono">Disquera</th>
                        </tr>
                    </thead>
                    <tbody>
                        {datos.map(item =>
                            <tr key={item.Artista}>
                                <td>{item.Artista}</td>
                                <td>{item.Album}</td>
                                <td>{item.NCanciones}</td>
                                <td>{item.Fecha}</td>
                                <td>{item.Duracion}</td>
                                <td>{item.Disquera}</td>
                            </tr>
                        )}
                    </tbody>
                </table>
        )
    }
    
    const buscar = () => {
        let datosFiltrados = listaClientes.filter(item => {
            return textoBuscar === ""
            ?true
            : item["Artista"].toLowerCase().indexOf(textoBuscar.toLowerCase())>-1 ||
            item["Album"].toLowerCase().indexOf(textoBuscar.toLowerCase())>-1 || 
            item["NCanciones"].toLowerCase().indexOf(textoBuscar.toLowerCase())>-1 || 
            item["Fecha"].toLowerCase().indexOf(textoBuscar.toLowerCase())>-1 || 
            item["Duracion"].toLowerCase().indexOf(textoBuscar.toLowerCase())>-1 ||
            item["Disquera"].toLowerCase().indexOf(textoBuscar.toLowerCase())>-1
        });
        setDatos(datosFiltrados);
    }

    return (
        <section className='p-2'>
            <div className="container">
                <h2>Dísqueras</h2>

                <div className="mb-3">
                    <input type="text" placeholder='Ingresar dato a buscar' className='form-control' 
                    value={textoBuscar} onChange={(event) => setTextoBuscar(event.target.value) }/>
                    <button className='btn btn-primary mt-3'
                    onClick={()=> buscar()}>Buscar </button>
                </div>

                {cargando
                    ?<div className="spinner">
                        <div className="double-bounce1"></div>
                        <div className="double-bounce2"></div>
                    </div> 
                    :dibujarTabla()}
            </div>
        </section>
    )
}
