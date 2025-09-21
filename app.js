/* let titulo = document.querySelector('h1');
titulo.innerHTML='Juego del número secreto'; */

/* let parrafo= document.querySelector('p');
parrafo.innerHTML='Indica un número del 1 al 10'; */
 numeroSecreto=0;
let intentos=0;
let listaNumerosSorteados = [];
let numeroMaximo =10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML=texto;
    return;
}

function verificarIntento(){
    //.getElementById busca el id del componente
    
        
        let numeroDeUsuario=parseInt(document.getElementById('valorUsuario').value);
        console.log(`número de ${intentos} intentos`);
        if (intentos<=3){
            if(numeroDeUsuario===numeroSecreto){
                asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos===1)? 'intento':'intentos'}`);
                document.getElementById('reiniciar').removeAttribute('disabled');
            }else{
                    //el usuario no acertó
                    if (numeroDeUsuario>numeroSecreto){
                        asignarTextoElemento('p','El número secreto es menor');  
                    }  
                    else{
                        asignarTextoElemento('p','El número secreto es mayor');    
                    }
                 //validacon de intentos
                    if (intentos===3){

                        asignarTextoElemento('p','Alcanzaste l número máximo de intentos');
                    }else{//como intentos no es igual a 3 se sigue el juego
                            intentos++;
                            limpiarCaja();
                         }
 
                }
        
        } 
    
    return; 
}

 function limpiarCaja() {
    document.querySelector('#valorUsuario').value='';
} 

function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
   console.log(numeroGenerado);
   console.log(listaNumerosSorteados);
   //si ya sorteamos todos los números, mostar un mensaje de juego terminado
   
   
   if(listaNumerosSorteados.length==numeroMaximo){
    asignarTextoElemento('p','Ya se sorteraon todos los números posibles');

   }else{

        //SI el número generado está incluido en la lista
        //el .include revisa toda la lista y devulve un boleano verdadero o falso
        //despues bucara el valor de numeroGeneraod en esa lista
        if(listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        }else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
   

}


function condicionesInicales(){
    asignarTextoElemento('h1','Juego del número secretos');
    asignarTextoElemento('p',`Indica un número del 1 al  ${numeroMaximo}`); 
    numeroSecreto=generarNumeroSecreto();
    intentos=1;

}
function reiniciarJuego(){
    //limpiar la caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números
     //Generar el número aleatorio
     //Inicializar número de intentos
    condicionesInicales();
  //Deshabilitar el botón de nuevo juego
    //document.getElementById('reiniciar').removeAttribute('disabled');
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

condicionesInicales();


// Desafíos:
//Crear una función que muestre "¡Hola, mundo!" en la consola.
/* function mensaje(){
    console.log('Hola Mundo');
    return;
}
mensaje(); */
//Crear una función que reciba un nombre como parámetro y muestre "¡Hola, [nombre]!" en la consola.

/* function mensajeNombre(nombre){
    console.log(`¡Bienvenido, ${nombre} !`);
return;
}

mensajeNombre();
mensajeNombre('Rafael'); */
//Crear una función que reciba un número como parámetro y devuelva el doble de ese número.
/* function numeroDoble(numero) {
    console.log(numero*2);
    return;
}
numeroDoble(5); */
//Crear una función que reciba tres números como parámetros y devuelva su promedio.
/* function promedio(num1,num2,num3) {
    let prom=(num1+num2+num3)/3;
    console.log(prom);
    return;
}

promedio(8,10,10); */
//Crear una función que reciba dos números como parámetros y devuelva el mayor de ellos.
/* function mayorDeDosNumeros(num1,num2){
if(num1>num2){
    console.log(`El número 1°: ${num1} es el mayor`);
}else{
    console.log(`El número 2°: ${num2} es el mayor`);
}
    return;
}

mayorDeDosNumeros(5,10); */
//Crear una función que reciba un número como parámetro y devuelva el resultado de multiplicar ese número por sí mismo. */
/* function multiplicacion(num1, num2) {
    let multi=num1*num2;
    console.log(`El resultado de multiplicar: ${num1} y el ${num2} es = ${multi}`);
   return; 
}

multiplicacion(9,5); */


//Desafíos:
/* //Crea una función que calcule el índice de masa corporal (IMC) de una persona a partir de su altura en metros y peso en kilogramos, que se recibirán como parámetros.
function indiceMC(altura, peso) {
    imc=peso/(altura*altura);
    alert(`El valor del IMC es: ${imc}`);
}

indiceMC(1.75,70); */
//Crea una función que calcule el valor del factorial de un número pasado como parámetro.
   /*  function factorial(numero) {
        let original=numero;
       
       let factor=1;
       while (numero>1){
        factor*=numero;
        console.log(factor);
        numero--;
       }
        
        alert(`El valor factorial de ${original} es ${factor}`);
        }
    
    factorial(5); */

//Crea una función que convierta un valor en dólares, pasado como parámetro, y devuelva el valor equivalente en reales(moneda brasileña,si deseas puedes hacerlo con el valor del dólar en tu país). Para esto, considera la cotización del dólar igual a R$4,80.
/* function dolares(moneda) {
    let valor =moneda /20;

    alert(`El valor de ${moneda} a dolares es igual a ${valor} Dolares`);
    
}

dolares(100); */
//Crea una función que muestre en pantalla el área y el perímetro de una sala rectangular, utilizando la altura y la anchura que se proporcionarán como parámetros.

/* function areaYPerimetro(a,b) {
    area=a*b;
    perimetro=a+a+b+b;
    alert(`La base del rectanguloa es: ${b}, y su altura es igual a: ${a} por lo tanto el area del rectangulo es: ${area} y el perimetro del rectangulo es: ${perimetro}`);
    
}

areaYPerimetro(8,5); */
//Crea una función que muestre en pantalla el área y el perímetro de una sala circular, utilizando su radio que se proporcionará como parámetro. Considera Pi = 3,14.
/* function areaYPerimetroCirculo(r) {
    area=r*3.14;
    perimetro=(r*2)*3.14;
    alert(`El radio de la circunferencia es ${r} por lo tanto el Diametro es: ${r*2}. El areas es ${area} y el perimetro es: ${perimetro}`);
    
}

areaYPerimetroCirculo(2); */
//Crea una función que muestre en pantalla la tabla de multiplicar de un número dado como parámetro. 
/* function tablas(tabla) {
    let num =1;
    let resultado= "";
/*    
    while(num<=10){
        console.log(`${tabla} X ${num} = ${tabla *num}`);
        num++;
    }
    */
/* while(num<=10)
{
    resultado+= `${tabla} X ${num} = ${tabla*num}\n`;
    num++;
}
alert(resultado);
}


tablas(2); */ 

//Desafíos
//Crea una lista vacía llamada "listaGenerica".
/* let listaGenerica=[];
console.log(` Esta es la lista generica ${listaGenerica}`); */
//Crea una lista de lenguajes de programación llamada "lenguagesDeProgramacion con los siguientes elementos: 'JavaScript', 'C', 'C++', 'Kotlin' y 'Python'.
/* let lenguajeDeProgrmacion =['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];
console.log(lenguajeDeProgrmacion); */
//Agrega a la lista "lenguagesDeProgramacion los siguientes elementos: 'Java', 'Ruby' y 'GoLang'.
/* let lenguajeDeProgramacion =['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];
lenguajeDeProgramacion.push('Java', 'Ruby', 'GoLang');
console.log(lenguajeDeProgramacion); */
//Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion.
/* let lenguajesDeProgrmacion= ['JavaScript', 'C', 'C++', 'Kotlin', 'Python','Java', 'Ruby', 'GoLang'];
function mostrarLista(){
    console.log(`Estos son los datos que se encuentran en la lista: ${lenguajesDeProgrmacion}`);
}

mostrarLista(); */
//Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion en orden inverso.


/* function ordenInverso(){
    let lenguajeDeProgramacion= ['JavaScript', 'C', 'C++', 'Kotlin', 'Python','Java', 'Ruby', 'GoLang'];
    for (let index = lenguajeDeProgramacion.length; index >=0; index--) {

        console.log(lenguajeDeProgramacion[index]);
        //const element = array[index];
        
    }
}
ordenInverso(); */
//Crea una función que calcule el promedio de los elementos en una lista de números.
/* function promedio(){
let listaDeNumero=[10,10,10,10,10,10,9];
 let total=0;
 let suma=0;
for (let index = 0; index < listaDeNumero.length; index++) {
     suma=suma + listaDeNumero[index];
     
}
total=suma/listaDeNumero.length;
console.log(`El promedio es de :${total}`);

}

promedio(); */


//Crea una función que muestre en la consola el número más grande y el número más pequeño en una lista.
function numero(){
let lista=[2,5,10,85,12,14,16,19,20,17];
let numeroMenor=0;
let numeroMayor=0;
let numeroInicial=0;


    for (let index = 0; index < lista.length-1; index++) {

        
        if(lista[index]<lista[index+1]){
        numeroMenor = lista[index];

        } 
        
    }
    console.log(lista[lista.length-1]);
console.log(lista);
console.log(`Este es el número menor de la lista: ${numeroMenor}`);
}
numero();

//Crea una función que devuelva la suma de todos los elementos en una lista.
//Crea una función que devuelva la posición en la lista donde se encuentra un elemento pasado como parámetro, o -1 si no existe en la lista.
//Crea una función que reciba dos listas de números del mismo tamaño y devuelva una nueva lista con la suma de los elementos uno a uno.
//Crea una función que reciba una lista de números y devuelva una nueva lista con el cuadrado de cada númer/