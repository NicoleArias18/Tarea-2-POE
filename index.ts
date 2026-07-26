//Metodos de arreglos, Desestructuracion y Enumeraciones
//Metodo .map

//listas de precios para ser modificados con .map y .filter

let PrecioBase: number[] = [100, 200, 250, 80, 550];
//utilizando .map, vamos a tomar cada elemento que hemos creado en este arreglo y lo vamos a modificar
//IVA DEL 13% a cada precio base 
let precioConIVA: number[] = PrecioBase.map((precio)=> precio * 1.13);
console.log("Presio Base: ", PrecioBase);
console.log("Precio con IVA: ", precioConIVA);
//Individual
PrecioBase.forEach((preciob)=>{
    console.log("Precios Base: " + preciob)
})
precioConIVA.forEach((precioIVA)=>{
    console.log("Los precios con IVA son: " + precioIVA.toFixed(2))
})
//Juntos
PrecioBase.forEach((base: number, index: number)=>{
    let PrecioIva = precioConIVA[index]
    console.log(`El precio base es: ${base}, El precio con iva es: ${PrecioIva.toFixed(2)}`);

})

//Metodo .filter
//Filtrar precios arriba de 200
let PreciosAltos: number[] = PrecioBase.filter((precioA)=> precioA > 200);
console.log("Los precios altos son: ", PreciosAltos)  

//Desustructuracion de un objeto y arreglos
type Usuario = {
    username: string;
    rol: string;
    experiencia: number;
}

let desarrollador : Usuario={
    username: "Panchito",
    rol: "FrontEnd",
    experiencia: 5
}
//forma tradicional
let n = desarrollador.username;
let r = desarrollador.rol;
console.log("Nombre: ",n, 
    "Rol: ", r
)

//Usando reestructuracion
const {username, rol} = desarrollador;
console.log("Nombre: "+ username, "Rol: ", rol)

//con arreglos de dos dimenciones
let coord: [number, number]= [145.45, -87.56];

const[lstitud, longitud] = coord
console.log("Latitud: "+ lstitud, "Longitud: ", longitud)


//Enum
enum Rol {
    ADMIN,
    USUARIO,
    INVITADO
}

// Uso
const miRol: Rol = Rol.ADMIN;
console.log(miRol); // 0 (valor numérico por defecto)

enum TipoEvento {
    CLICK = "CLICK",
    KEYDOWN = "KEYDOWN",
    MOUSEMOVE = "MOUSEMOVE"
}

// Uso
const evento: TipoEvento = TipoEvento.CLICK;
console.log(evento); // "CLICK"