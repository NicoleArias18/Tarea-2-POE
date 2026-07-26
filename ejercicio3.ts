// Enunciado: Dado un objeto que representa un evento, usa desestructuración para extraer sus propiedades en variables individuales.

// // Objeto de evento
//  const eventos = {
//    tipo: "CLICK",
//    coordenadas: { x: 100, y: 200 },
//    usuario: "Ana"
//  };


const eventos = {
   tipo: "CLICK",
   coordenadas: { x: 100, y: 200 },
   usuario: "Ana"
 };

 const {tipo, coordenadas: { x , y }, usuario} = eventos
 console.log("Tipo: "+ tipo, "X: ", x, "Y: ", y, "Usuario: ", usuario)



// // TODO: Desestructurar en: tipo, x, y, usuario

// 🎯 Objetivo: Practicar desestructuración de objetos anidados.