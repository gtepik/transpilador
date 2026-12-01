import "../styles/styles.css";
const codigoPython = document.getElementById("codigoPython");
const codigoJavaScript = document.getElementById("codigoJavaScript");     // obtienen los cuadros de texto, bordes y espacios de msj del html
const btnTranspilar = document.getElementById("btnTranspilar");
const btnLimpiar = document.getElementById("btnLimpiar");
const btnCopiar = document.getElementById("btnCopiar");

const alertas = document.getElementById("alertas");

function mostrarAlerta(mensaje) {                       //funcion para mostrar msj al usuario en pantalla
    alertas.textContent = mensaje;
    alertas.classList.remove("error","exito","info");
    const texto = mensaje.toLowerCase();
    if(
        texto.includes("error") ||
        texto.includes("escribe") ||
        texto.includes("vacío") ||
        texto.includes("vacio") ||
        texto.includes("inválido") ||
        texto.includes("invalido")
    ){
        alertas.classList.add("error");
        alertas.textContent = "x" + mensaje;
    }else if (
        texto.includes("correctamente") ||
        texto.includes("éxito") ||
        texto.includes("exito") ||
        texto.includes("copiado")
    ){
        alertas.classList.add("exito");
        alertas.textContent = "✔ " + mensaje; 
    }else{
        alertas.classList.add("info");
        alertas.textContent = "ℹ " + mensaje;
    }
}
function convertirExpresion(texto) {                    //funcion que cambia algunas palabras y operadores de python a js 
    texto = texto.replace(/\bTrue\b/g, "true");
    texto = texto.replace(/\bFalse\b/g, "false");
    texto = texto.replace(/\bNone\b/g, "null");
    texto = texto.replace(/\band\b/g, "&&");
    texto = texto.replace(/\bor\b/g, "||");
    texto = texto.replace(/\bnot\b/g, "!");

    return texto;
}

function convertirFor(texto) {                                                //funcion que identifica y convierte lso ciclos for de python a js 
    let datos = texto.match(
        /^for\s+(\w+)\s+in\s+range\((\d+)(?:,\s*(\d+))?(?:,\s*(-?\d+))?\):$/
    );

    if (datos !== null) {

        let variable = datos[1];
        let inicio = 0;
        let fin = 0;
        let paso = 1;
        if (datos[3] === undefined) {
            fin = Number(datos[2]);
        } else {
            inicio = Number(datos[2]);
            fin = Number(datos[3]);
        }
        if (datos[4] !== undefined) {
            paso = Number(datos[4]);
        }
        if (paso === 0) {
            throw new Error("no puede ser cero.");
        }
        let condicion;

        if (paso > 0) {
            condicion = variable + " < " + fin;
        } else {
            condicion = variable + " > " + fin;
        }

        return "for (let " + variable + " = " + inicio +
            "; " + condicion +
            "; " + variable + " += " + paso + ") {";
    }
    return null;
}
function convertirLinea(texto, espacios, variables) {           //funcion que revisa cada linea de python y la conveirte segun su instruccioin
    if (texto.startsWith("#")) {
        return espacios + "//" + texto.substring(1);
    }
    let impresion = texto.match(/^print\((.*)\)$/);
    if (impresion !== null) {
        return espacios + "console.log(" +
            convertirExpresion(impresion[1]) + ");";
    }
    let cicloFor = convertirFor(texto);
    if (cicloFor !== null) {
        return espacios + cicloFor;
    }
    let cicloWhile = texto.match(/^while\s+(.+):$/);
    if (cicloWhile !== null) {
        return espacios + "while (" +
            convertirExpresion(cicloWhile[1]) + ") {";
    }
    let condicionIf = texto.match(/^if\s+(.+):$/);
    if (condicionIf !== null) {
        return espacios + "if (" +
            convertirExpresion(condicionIf[1]) + ") {";
    }
    let condicionElif = texto.match(/^elif\s+(.+):$/);
    if (condicionElif !== null) {
        return espacios + "else if (" +
            convertirExpresion(condicionElif[1]) + ") {";
    }
    if (texto === "else:") {
        return espacios + "else {";
    }
    let funcion = texto.match(/^def\s+(\w+)\s*\((.*?)\):$/);
    if (funcion !== null) {
        return espacios + "function " +
            funcion[1] + "(" + funcion[2] + ") {";
    }
    let retorno = texto.match(/^return(?:\s+(.+))?$/);
    if (retorno !== null) {
        if (retorno[1] === undefined) {
            return espacios + "return;";
        }
        return espacios + "return " +
            convertirExpresion(retorno[1]) + ";";
    }
    if (texto === "try:") {
        return espacios + "try {";
    }
    let excepcion = texto.match(
        /^except(?:\s+\w+)?(?:\s+as\s+(\w+))?:$/
    );
    if (excepcion !== null) {
        let nombreError = excepcion[1] || "error";
        return espacios + "catch (" + nombreError + ") {";
    }
    if (texto === "finally:") {
        return espacios + "finally {";
    }
    if (texto === "pass") {
        return espacios + ";";
    }
    let error = texto.match(/^raise\s+(.+)$/);
    if (error !== null) {
        return espacios + "throw " +
            convertirExpresion(error[1]) + ";";
    }
    let variable = texto.match(
        /^([a-zA-Z_]\w*)\s*=\s*(?!=)(.+)$/
    );
    if (variable !== null) {
        let nombre = variable[1];
        let valor = convertirExpresion(variable[2]);
        if (variables.includes(nombre)) {
            return espacios + nombre + " = " + valor + ";";
        }
        variables.push(nombre);
        return espacios + "let " + nombre + " = " + valor + ";";
    }
    return espacios + convertirExpresion(texto) + ";";
}
function transpilar() {                                                                 //funcion que recibe el codigo , lo seapra por lineas y reliza la conversion 
    let codigo = codigoPython.value;
    if (codigo.trim() === "") {
        mostrarAlerta("Escribe código Python antes de transpilar.");
        codigoJavaScript.value = "";
        return;
    }
    let lineas = codigo.split("\n");
    let salida = [];
    let bloques = [];
    let variables = [];
    try {
        for (let linea of lineas) {
            let espacios = linea.match(/^[ \t]*/)[0]
                .replace(/\t/g, "    ");
            let nivel = espacios.length;
            let contenido = linea.trim();
            if (contenido === "") {
                salida.push("");
                continue;
            }
            let continuacion =
                /^(elif\s+.+:|else:|except(?:\s+.+)?:|finally:)$/.test(contenido);
            while (
                bloques.length > 0 &&
                nivel <= bloques[bloques.length - 1]
            ) {
                if (
                    continuacion &&
                    nivel === bloques[bloques.length - 1]
                ) {
                    bloques.pop();
                    salida.push(" ".repeat(nivel) + "}");
                    break;
                }

                let nivelCierre = bloques.pop();

                salida.push(" ".repeat(nivelCierre) + "}");
            }
            let resultado = convertirLinea(
                contenido,
                espacios,
                variables
            );
            salida.push(resultado);
            if (
                /^(if\s+.+:|elif\s+.+:|else:|while\s+.+:|for\s+.+:|def\s+.+:|try:|except(?:\s+.+)?:|finally:)$/.test(contenido)
            ) {
                bloques.push(nivel);
            }
        }
        while (bloques.length > 0) {

            let nivelCierre = bloques.pop();

            salida.push(" ".repeat(nivelCierre) + "}");
        }
        let resultado = salida.join("\n");
        codigoJavaScript.value = resultado;
        mostrarAlerta("El código se convirtió correctamente.");
    } catch (error) {
        codigoJavaScript.value = "";
        mostrarAlerta("Error: " + error.message);
    }
}
function limpiar() {                                                                  //limpia el contenido de los dos cuadros de texto 
    codigoPython.value = "";
    codigoJavaScript.value = "";
    mostrarAlerta("Los campos se limpiaron correctamente.");
}
function copiar() {                                                            //copia el codigo js generado
    let resultado = codigoJavaScript.value;
    if (resultado.trim() === "") {
        mostrarAlerta("No hay código para copiar.");
        return;
    }
    navigator.clipboard.writeText(resultado)
        .then(function () {
            mostrarAlerta("Código copiado correctamente.");
        })
        .catch(function () {
            mostrarAlerta("No se pudo copiar el código.");
        });
}
btnTranspilar.addEventListener("click", transpilar);    // permiten ejecutar las funciones al presionar los botones 
btnLimpiar.addEventListener("click", limpiar);
btnCopiar.addEventListener("click", copiar);
