import React, { useEffect, useState } from 'react'

export default function Categorias() {
    const [listaArtistas, setlistaArtistas] = useState([]);
    const [idartista1, setidartista] = useState("");
    const [nombre, setNombre] = useState("");
    const [discografica, setdiscografica] = useState("");
    const [genero, setgenero] = useState("");
    const [pais, setpais] = useState("");
    const [edad, setedad] = useState("");

    useEffect(() => {
        leerServicio();
    }, [])

    const leerServicio = () => {
        const rutaServicio = "http://localhost/servicioEP3/artistas.php";
        fetch(rutaServicio)
            .then(response => response.json())
            .then(data => {
                //console.log(data);
                setlistaArtistas(data);
            });
    }

    const borrarCampos = () =>{
        setNombre("");
        setdiscografica("");
        setgenero("");
        setpais("");
        setedad("");
    }
    const llenarCampos = (item) =>{
        //console.log(item);
        setidartista(item.idartista);
        setNombre(item.nombre);
        setdiscografica(item.discografica);
        setgenero(item.genero);
        setpais(item.pais);
        setedad(item.edad);
    }

    const dibujarTabla = () => {
        return(
            <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Discografica</th>
                            <th>Género</th>
                            <th>País</th>
                            <th>Edad</th>
                        </tr>
                    </thead>
                    <tbody>
                        {listaArtistas.map(item =>
                            <tr key={item.idartista}>
                                <td>{item.idartista}</td>
                                <td>{item.nombre}</td>
                                <td>{item.discografica}</td>
                                <td>{item.genero}</td>
                                <td>{item.pais}</td>
                                <td>{item.edad}</td>
                                <td>{<i className="bi bi-pencil-square" onClick={() => llenarCampos(item)}
                                data-bs-toggle="modal" data-bs-target="#updateModal"></i>}</td>
                                <td>{<i className="bi bi-x-circle"></i>}</td>
                                <td>{}</td>
                            </tr>
                        )}
                    </tbody>
                </table>
        )
    }

const insertarFila = (event) =>{
    event.preventDefault();
    //console.log(nombre + "---" + discografica);
    document.querySelector("#insertModal .btn-close").click();
    const rutaServicio = "http://localhost/servicioEP3/artistasinsertar.php";

    let formData = new FormData();
    formData.append("nombre", nombre);
    formData.append("discografica", discografica);
    formData.append("genero", genero);
    formData.append("pais", pais);
    formData.append("edad", edad);

    fetch(rutaServicio, {
        method: "POST",
        body: formData
    })

    .then(response => response.text())
    .then(result =>{
        leerServicio();
        alert("Se ha agregado el artista " + nombre + result)
    })
}
const actualizarFila = (event) =>{
    event.preventDefault();
    //console.log(nombre + "---" + discografica);
    document.querySelector("#updateModal .btn-close").click();
    const rutaServicio = "http://localhost/servicioEP3/artistasactualizar.php";

    let formData = new FormData();
    formData.append("idartista", idartista1);
    formData.append("nombre", nombre);
    formData.append("discografica", discografica);
    formData.append("genero", genero);
    formData.append("pais", pais);
    formData.append("edad", edad);

    fetch(rutaServicio, {
        method: "POST",
        body: formData
    })

    .then(response => response.text())
    .then(result =>{
        leerServicio();
        alert("Se ha agregado el artista " + nombre + result)
    })
}

const showInsertModal = () => {
    return(
        <div className="modal fade" id="insertModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h1 className="modal-title fs-5" id="exampleModalLabel">Nuevo Artista</h1>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>

      <form onSubmit={(event) => insertarFila(event)}>
      <div className="modal-body">

        <div className="mb-3">
        <input type="text" className='form-control' placeholder='Nombre'
        value={nombre} required minLength="2"
        onChange={(event) => setNombre(event.target.value)}/>
        </div>

        <div className="mb-3">
        <input type="text" className='form-control' placeholder='Discografica'
        value={discografica} required minLength="2"
        onChange={(event) => setdiscografica(event.target.value)}/>
        </div>

        <div className="mb-3">
        <input type="text" className='form-control' placeholder='Género'
        value={genero} required minLength="2"
        onChange={(event) => setgenero(event.target.value)}/>
        </div>

        <div className="mb-3">
        <input type="text" className='form-control' placeholder='País'
        value={pais} required minLength="4"
        onChange={(event) => setpais(event.target.value)}/>
        </div>

        <div className="mb-3">
       <input type="text" className='form-control' placeholder='Edad'
       value={edad} required minLength="1"
       onChange={(event) => setedad(event.target.value)}/>
       </div>

      </div>
      <div className="modal-footer">
        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
        <button type="submit" className="btn btn-primary">Guardar</button>
      </div>
      </form>
    </div>
  </div>
</div>
    )
}

const showUpdateModal = () =>{
return(
    <div className="modal fade" id="updateModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h1 className="modal-title fs-5" id="exampleModalLabel">Actualizar Categoría</h1>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>

      <form onSubmit={(event) => actualizarFila(event)}>
      <div className="modal-body">

      <div className="mb-3">
        <input type="text" className='form-control' placeholder='Nombre'
        value={nombre} required minLength="2"
        onChange={(event) => setNombre(event.target.value)}/>
        </div>

        <div className="mb-3">
        <input type="text" className='form-control' placeholder='Discografica'
        value={discografica} required minLength="2"
        onChange={(event) => setdiscografica(event.target.value)}/>
        </div>

        <div className="mb-3">
        <input type="text" className='form-control' placeholder='Género'
        value={genero} required minLength="2"
        onChange={(event) => setgenero(event.target.value)}/>
        </div>

        <div className="mb-3">
        <input type="text" className='form-control' placeholder='País'
        value={pais} required minLength="4"
        onChange={(event) => setpais(event.target.value)}/>
        </div>

        <div className="mb-3">
       <input type="text" className='form-control' placeholder='Edad'
       value={edad} required minLength="1"
       onChange={(event) => setedad(event.target.value)}/>
       </div>

      </div>
      <div className="modal-footer">
        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
        <button type="submit" className="btn btn-primary">Guardar</button>
      </div>
      </form>
    </div>
  </div>
</div>
)
}

return(
    <>
    <section className="">
      <div className="container">
        <h2>Artistas</h2>
        <div>
            <button className='btn btn-primary mb-2' onClick={() =>borrarCampos()} 
            data-bs-toggle="modal" data-bs-target="#insertModal">
                Agregar Artista
            </button>
        </div>
        {dibujarTabla()}
      </div>
    </section>
{showInsertModal()}
{showUpdateModal()}
    
    </>
  );
}
