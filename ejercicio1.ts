// Transformar productos con .map()
// Enunciado: Dado un arreglo de productos con nombre y precio, usa .map() para crear un nuevo arreglo que incluya un descuento del 10% a cada precio.

// // Datos de entrada
 const productos = [
   { nombre: "Laptop", precio: 800 },
   { nombre: "Mouse", precio: 25 },
   { nombre: "Teclado", precio: 60 }
 ];
 let descuento = 0.10

 const descuentoProductos = productos.map((producto)=>{
 return {nombre: producto.nombre, precio: producto.precio - producto.precio * descuento} 
})
 console.log("Productos: ",productos)
 console.log("Precios de productos con 10% de descuento: ", descuentoProductos)

// // TODO: Usar .map() para aplicar descuento del 10%
// // Resultado esperado: [{ nombre: "Laptop", precio: 720 }, ...]

// 🎯 Objetivo: Practicar .map() y transformación de datos.


