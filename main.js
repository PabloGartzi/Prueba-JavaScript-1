/* Ejercicio 1
Declara una función que acepte una palabra como parámetro y la devuelva con todos sus caracteres en mayúsculas y separados por espacios. Ejemplo: Para "Ana" devolverá "A N A". */
function devolverMayusculas(palabra){
    let palabraMayus = "";
    if (isNaN(palabra)){
        for(let i = 0; i < palabra.length; i++){ //Bucle para recorrer el string palabra
            palabraMayus = palabraMayus + palabra[i].toUpperCase()+" "; //Concateno el nuevo caracter junto con un espacio en blanco a la variable palabraMayus
        }
        palabraMayus = palabraMayus.trim();//Esto lo hago para quitar el espacio final que genero en el bucle
        console.log(palabraMayus);
    }
    else{
        console.log("Eso no es una palabra.");
        return 0;
    }
}
devolverMayusculas("Hector")
devolverMayusculas("apruebame")
devolverMayusculas("porfa")


/* Ejercicio 2
Declara una función que acepte un nombre como parámetro y devuelva el número de palabras que tiene el nombre. Ejemplo: Para "Antonio Alberto Jesús" devolverá 3.*/
function contarPalabras(frase){
    //Podriamos hacer una verificación para asegurarnos de que no hay numeros en el parametro frase pero no especifica nada asi que los tomaremos como palabras también
    let arrayPalabras = frase.split(" "); //Primero mediante split, separamos el string que nos han dado y conseguimos un array con las palabras
    console.log(`La frase tiene: ${arrayPalabras.length} palabras`); //usando length sabemos cuantas palabras hay
    return arrayPalabras.length;
}
contarPalabras("Hector")
contarPalabras("siento mucho")
contarPalabras("lo de mi pagina web")


/* Ejercicio 3:
Diseña un algoritmo que cuente las veces que aparece una determinada letra en una frase. */
/*============================= PSEUDO CODIGO =============================*/
/*
INCIO
    SI frase no es un numero && letra no es un numero ENTONCES
        INICIALIZAR_VARIABLE contador = 0;
        PARA i desde 0 hasta el tamaño de frase -1 HACER
            SI Letra es igual al caracter de frase en la posicion i ENTONCES
                contador <- contador + 1;
            FIN_SI
        FIN_PARA
        MOSTRAR `La frase tiene: ${contador} ${letra}`
        DEVOLVER contador
    SI_NO 
        ESCRIBIR "Alguna de las entradas de la función no es una palabra"
        DEVOLVER 0;
    FIN_SI
FIN
*/
function contarLetra(frase, letra){
    if (isNaN(frase)&&isNaN(letra)){
        let contador = 0;
        for(let i = 0; i < frase.length; i++){
            if(frase[i]==letra){
                contador = contador +1;
            }
        }
        console.log(`La frase tiene: ${contador} '${letra}'`);
        return contador;
    }
    else{
        console.log("Alguna de las entradas de la función no es una palabra");
        return 0;
    }
}
contarLetra("Hector", "e")
contarLetra("siento mucho", "o")
contarLetra("lo de mi pagina web", "a")