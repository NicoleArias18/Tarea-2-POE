// Enunciado: Usando el mismo arreglo de productos, usa .filter() para crear un nuevo arreglo con los productos que cuesten más de $50.

// // Datos de entrada
 const lproductos = [
   { nombre: "Laptop", precio: 800 },
   { nombre: "Mouse", precio: 25 },
   { nombre: "Monitor", precio: 200 },
   { nombre: "USB", precio: 15 }
 ];

 const preciosAltos= lproductos.filter((productoA)=>
        productoA.precio > 50
    
 )

 console.log(preciosAltos)

// // TODO: Usar .filter() para productos > $50
// // Resultado esperado: Laptop (800), Monitor (200)

// 🎯 Objetivo: Practicar .filter() y condiciones de filtrado.