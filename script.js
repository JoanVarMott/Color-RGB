//hace referencia a los inputs de los colores
//obtenemos los elementos del DOM que contienen los inputs de los colores
//para poder cambiar el color del fondo
const inputRojo = document.getElementById('rojo');
const inputVerde = document.getElementById("verde");
const inputAzul = document.getElementById("azul");

//obtenemos los elementos del DOM que contienen el texto de los colores
//para poder mostrar el valor actual de cada color
const textoRojo = document.getElementById("texto-Rojo");
const textoVerde = document.getElementById("texto-Verde");
const textoAzul = document.getElementById("texto-Azul");

//nos va a permitir obtener el valor actual del input
let rojo = inputRojo.value;
let verde = inputVerde.value;
let azul = inputAzul.value;

//reemplazamos los valores de los inputs por los valores iniciales
textoRojo.innerText = rojo;
textoVerde.innerText = verde;
textoAzul.innerText = azul;

//funcion que cambia el color del fondo
function cambiarColor() {
    const color = `rgb(${rojo}, ${verde}, ${azul})`;
    document.body.style.backgroundColor = color;
}

//para actualizar rojo
inputRojo.addEventListener('change', (e)=>{
    //rojo = inputRojo.value;
    rojo = e.target.value;
    textoRojo.innerText = rojo;
    cambiarColor(rojo, verde, azul);
});

//para actualizar verde
inputVerde.addEventListener('change', (e) =>{
    //verde = inputVerde.value;
    verde = e.target.value;
    textoVerde.innerText = verde;
    cambiarColor(rojo, verde, azul);
});

//para actualizar azul
inputAzul.addEventListener('change', (e) =>{
    //azul = inputAzul.value;
    azul = e.target.value;
    textoAzul.innerText = azul;
    cambiarColor(rojo, verde, azul);
});
