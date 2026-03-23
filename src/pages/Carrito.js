import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

export default function Carrito() {
    const [itemsCarrito, SetItemsCarrito] = useState([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        leerDatosCarrito();
    },[])

    const leerDatosCarrito = async () =>{
        let datosCarrito = await JSON.parse(sessionStorage.getItem("carrito"));
        SetItemsCarrito(datosCarrito);
        calcularTotal(datosCarrito);
    }

    const dibujarTabla = () => {
        return(
            <table className="table">
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Nombre</th>
                            <th className='text-end'>Precio</th>
                            <th className='text-end'>Cantidad</th>
                            <th className='text-end'>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {itemsCarrito.map(item =>
                            <tr key={item.idproducto}>
                                <td>{item.idproducto}</td>
                                <td>{item.nombre}</td>
                                <td className='text-end'>{parseFloat(item.precio).toFixed(2)}</td>
                                <td className='text-end'>{item.cantidad}</td>
                                <td className='text-end'>{(item.precio * item.cantidad).toFixed(2)}</td>
                                <td><i className="bi bi-trash3-fill btnEliminar"
                                onClick={() => eliminarItemCarrito(item)}></i></td>
                            </tr>
                        )}
                    </tbody>
                    <tfoot>
                        <tr><th colSpan="4" className='text-end'>Total:</th><th className='text-end'>S/ {total.toFixed(2)}</th></tr>
                    </tfoot>
                </table>
        )
    }
    const eliminarItemCarrito = (item) => {
        let carritoMenos = itemsCarrito.filter(itemC => itemC.idproducto !== item.idproducto);
        SetItemsCarrito(carritoMenos);
        sessionStorage.setItem("carrito", JSON.stringify(carritoMenos));
        calcularTotal(carritoMenos);
    }

    const vaciarCarrito = () => {
        sessionStorage.removeItem("carrito");
        SetItemsCarrito(null);
        setTotal(0);
    }

    const calcularTotal = (datosCarrito) => {
        /*let acumulador = 0;
        for(let i=0; i<datosCarrito.length; i++){
            acumulador += datosCarrito[i].cantidad * datosCarrito[i].precio
        }*/
        let totalCarrito = datosCarrito.reduce((acumulador, item) => acumulador + item.cantidad * item.precio, 0);

        setTotal(totalCarrito);
    }
 
    return (
    <section className='p-2'>
        <div className="container">
                <h2>Carrito de compras</h2>
                <div className="row">
                    <div className="col-md-10">
                        {itemsCarrito === null || itemsCarrito.length === 0
                        ?"El carrito está vacío"
                        :dibujarTabla()}
                    </div>
                    <div className="col-md-2">
                        <button className='btn btn-danger'
                        onClick={() => vaciarCarrito()}>Vaciar carrito
                        </button>
                    </div>
                </div>
            </div>
        </section>
  )
}
