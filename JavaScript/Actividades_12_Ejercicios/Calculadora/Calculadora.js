window.onload = function() {
    
    document.getElementById("valor").onkeydown = function(event){
        return numeros(event)
    }

    var signos = "+-*/";
    var botones = new Array();
    botones = document.querySelectorAll("input[type=button]");

    for (let i = 0; i < botones.length; i++) {
        botones[i].onclick = function() {
            let n = this.value;
            console.log(n);

            if(n == "C"){
                borrar();

            } else if (n == "<") {
                borrarCaracter();

            } else if (n == "=") {
                calcular();

            } else if (signos.indexOf(n) > -1 && signos.indexOf(n) < 10) {
                validarSigno(n);

            }else {
                regresar(n);

            }
        }
        
    }
}

/******************** 
 * FUNCIONES 
********************/

function numeros (e) {
    let tecla = e.keyCode;
    let teclado = String.fromCharCode(tecla);
    let especiales = new Array();
    let bandera = false;
    let numeros = "123456790.";

    especiales["backspace"] = 8;
    especiales["izquierda"] = 37;
    especiales["derecha"] = 39;

    bandera = especiales.includes(tecla);

    console.log("tecla: " + tecla+ " teclado: " +teclado)

    if(numeros.indexOf(teclado) == -1 && bandera == false){
        return false;
    }
}

function borrar (){
    console.log("Funcion BORRAR");
    document.forma.valor.value = "";
}

function borrarCaracter (){
    console.log("Funcion BORRAR CARACTER");
    let anterior = document.getElementById("valor").value;
    let nuevo = anterior.substring(0, anterior.length - 1);
    document.getElementById("valor").value = nuevo;
}

function calcular (){
    console.log("Funcion CALCULAR");
    let resusltado = eval(document.getElementById("valor").value);
    if(resusltado == "Infinite") {
        document.getElementById("valor").value = "ERROR"
    } else {
        document.getElementById("valor").value = resusltado;
    }
}

function validarSigno (n){
    console.log("Funcion VALIDAR SIGNO");
    let anterior = document.getElementById("valor").value;

    if(anterior !== ""){
        document.getElementById("valor").value = anterior + n;
        let cadena = document.getElementById("valor").value;
        let record = 0;
        let igual = 1;

        for (let i = 0; i < cadena.length; i++) {
            if(cadena.charAt(i) == "+" || cadena.charAt(i) == "-" || cadena.charAt(i) == "*" || cadena.charAt(i) == "/" || cadena.charAt(i) == "."){
                igual ++;
            } else {
                igual = 1;
            }

            if (igual > record){
                record = igual;
            }
            
            if (record > 2){
                var numero = cadena.substring(0, cadena.length - 1);
                document.getElementById("valor").value = numero;
                record =0;
                igual = 1;
            }
        }
    }
}

function regresar (n){
    console.log("Funcion REGRESAR NUMERO");
    let anterior = document.getElementById("valor").value;
    let nuevo = anterior + n;
    document.getElementById("valor").value = nuevo;
}
