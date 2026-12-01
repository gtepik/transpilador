/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/js/app.js"
/*!***********************!*\
  !*** ./src/js/app.js ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_styles_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../styles/styles.css */ \"./src/styles/styles.css\");\n\nconst codigoPython = document.getElementById(\"codigoPython\");\nconst codigoJavaScript = document.getElementById(\"codigoJavaScript\"); // obtienen los cuadros de texto, bordes y espacios de msj del html\nconst btnTranspilar = document.getElementById(\"btnTranspilar\");\nconst btnLimpiar = document.getElementById(\"btnLimpiar\");\nconst btnCopiar = document.getElementById(\"btnCopiar\");\nconst alertas = document.getElementById(\"alertas\");\nfunction mostrarAlerta(mensaje) {\n  //funcion para mostrar msj al usuario en pantalla\n  alertas.textContent = mensaje;\n  alertas.classList.remove(\"error\", \"exito\", \"info\");\n  const texto = mensaje.toLowerCase();\n  if (texto.includes(\"error\") || texto.includes(\"escribe\") || texto.includes(\"vacío\") || texto.includes(\"vacio\") || texto.includes(\"inválido\") || texto.includes(\"invalido\")) {\n    alertas.classList.add(\"error\");\n    alertas.textContent = \"x\" + mensaje;\n  } else if (texto.includes(\"correctamente\") || texto.includes(\"éxito\") || texto.includes(\"exito\") || texto.includes(\"copiado\")) {\n    alertas.classList.add(\"exito\");\n    alertas.textContent = \"✔ \" + mensaje;\n  } else {\n    alertas.classList.add(\"info\");\n    alertas.textContent = \"ℹ \" + mensaje;\n  }\n}\nfunction convertirExpresion(texto) {\n  //funcion que cambia algunas palabras y operadores de python a js \n  texto = texto.replace(/\\bTrue\\b/g, \"true\");\n  texto = texto.replace(/\\bFalse\\b/g, \"false\");\n  texto = texto.replace(/\\bNone\\b/g, \"null\");\n  texto = texto.replace(/\\band\\b/g, \"&&\");\n  texto = texto.replace(/\\bor\\b/g, \"||\");\n  texto = texto.replace(/\\bnot\\b/g, \"!\");\n  return texto;\n}\nfunction convertirFor(texto) {\n  //funcion que identifica y convierte lso ciclos for de python a js \n  let datos = texto.match(/^for\\s+(\\w+)\\s+in\\s+range\\((\\d+)(?:,\\s*(\\d+))?(?:,\\s*(-?\\d+))?\\):$/);\n  if (datos !== null) {\n    let variable = datos[1];\n    let inicio = 0;\n    let fin = 0;\n    let paso = 1;\n    if (datos[3] === undefined) {\n      fin = Number(datos[2]);\n    } else {\n      inicio = Number(datos[2]);\n      fin = Number(datos[3]);\n    }\n    if (datos[4] !== undefined) {\n      paso = Number(datos[4]);\n    }\n    if (paso === 0) {\n      throw new Error(\"no puede ser cero.\");\n    }\n    let condicion;\n    if (paso > 0) {\n      condicion = variable + \" < \" + fin;\n    } else {\n      condicion = variable + \" > \" + fin;\n    }\n    return \"for (let \" + variable + \" = \" + inicio + \"; \" + condicion + \"; \" + variable + \" += \" + paso + \") {\";\n  }\n  return null;\n}\nfunction convertirLinea(texto, espacios, variables) {\n  //funcion que revisa cada linea de python y la conveirte segun su instruccioin\n  if (texto.startsWith(\"#\")) {\n    return espacios + \"//\" + texto.substring(1);\n  }\n  let impresion = texto.match(/^print\\((.*)\\)$/);\n  if (impresion !== null) {\n    return espacios + \"console.log(\" + convertirExpresion(impresion[1]) + \");\";\n  }\n  let cicloFor = convertirFor(texto);\n  if (cicloFor !== null) {\n    return espacios + cicloFor;\n  }\n  let cicloWhile = texto.match(/^while\\s+(.+):$/);\n  if (cicloWhile !== null) {\n    return espacios + \"while (\" + convertirExpresion(cicloWhile[1]) + \") {\";\n  }\n  let condicionIf = texto.match(/^if\\s+(.+):$/);\n  if (condicionIf !== null) {\n    return espacios + \"if (\" + convertirExpresion(condicionIf[1]) + \") {\";\n  }\n  let condicionElif = texto.match(/^elif\\s+(.+):$/);\n  if (condicionElif !== null) {\n    return espacios + \"else if (\" + convertirExpresion(condicionElif[1]) + \") {\";\n  }\n  if (texto === \"else:\") {\n    return espacios + \"else {\";\n  }\n  let funcion = texto.match(/^def\\s+(\\w+)\\s*\\((.*?)\\):$/);\n  if (funcion !== null) {\n    return espacios + \"function \" + funcion[1] + \"(\" + funcion[2] + \") {\";\n  }\n  let retorno = texto.match(/^return(?:\\s+(.+))?$/);\n  if (retorno !== null) {\n    if (retorno[1] === undefined) {\n      return espacios + \"return;\";\n    }\n    return espacios + \"return \" + convertirExpresion(retorno[1]) + \";\";\n  }\n  if (texto === \"try:\") {\n    return espacios + \"try {\";\n  }\n  let excepcion = texto.match(/^except(?:\\s+\\w+)?(?:\\s+as\\s+(\\w+))?:$/);\n  if (excepcion !== null) {\n    let nombreError = excepcion[1] || \"error\";\n    return espacios + \"catch (\" + nombreError + \") {\";\n  }\n  if (texto === \"finally:\") {\n    return espacios + \"finally {\";\n  }\n  if (texto === \"pass\") {\n    return espacios + \";\";\n  }\n  let error = texto.match(/^raise\\s+(.+)$/);\n  if (error !== null) {\n    return espacios + \"throw \" + convertirExpresion(error[1]) + \";\";\n  }\n  let variable = texto.match(/^([a-zA-Z_]\\w*)\\s*=\\s*(?!=)(.+)$/);\n  if (variable !== null) {\n    let nombre = variable[1];\n    let valor = convertirExpresion(variable[2]);\n    if (variables.includes(nombre)) {\n      return espacios + nombre + \" = \" + valor + \";\";\n    }\n    variables.push(nombre);\n    return espacios + \"let \" + nombre + \" = \" + valor + \";\";\n  }\n  return espacios + convertirExpresion(texto) + \";\";\n}\nfunction transpilar() {\n  //funcion que recibe el codigo , lo seapra por lineas y reliza la conversion \n  let codigo = codigoPython.value;\n  if (codigo.trim() === \"\") {\n    mostrarAlerta(\"Escribe código Python antes de transpilar.\");\n    codigoJavaScript.value = \"\";\n    return;\n  }\n  let lineas = codigo.split(\"\\n\");\n  let salida = [];\n  let bloques = [];\n  let variables = [];\n  try {\n    for (let linea of lineas) {\n      let espacios = linea.match(/^[ \\t]*/)[0].replace(/\\t/g, \"    \");\n      let nivel = espacios.length;\n      let contenido = linea.trim();\n      if (contenido === \"\") {\n        salida.push(\"\");\n        continue;\n      }\n      let continuacion = /^(elif\\s+.+:|else:|except(?:\\s+.+)?:|finally:)$/.test(contenido);\n      while (bloques.length > 0 && nivel <= bloques[bloques.length - 1]) {\n        if (continuacion && nivel === bloques[bloques.length - 1]) {\n          bloques.pop();\n          salida.push(\" \".repeat(nivel) + \"}\");\n          break;\n        }\n        let nivelCierre = bloques.pop();\n        salida.push(\" \".repeat(nivelCierre) + \"}\");\n      }\n      let resultado = convertirLinea(contenido, espacios, variables);\n      salida.push(resultado);\n      if (/^(if\\s+.+:|elif\\s+.+:|else:|while\\s+.+:|for\\s+.+:|def\\s+.+:|try:|except(?:\\s+.+)?:|finally:)$/.test(contenido)) {\n        bloques.push(nivel);\n      }\n    }\n    while (bloques.length > 0) {\n      let nivelCierre = bloques.pop();\n      salida.push(\" \".repeat(nivelCierre) + \"}\");\n    }\n    let resultado = salida.join(\"\\n\");\n    codigoJavaScript.value = resultado;\n    mostrarAlerta(\"El código se convirtió correctamente.\");\n  } catch (error) {\n    codigoJavaScript.value = \"\";\n    mostrarAlerta(\"Error: \" + error.message);\n  }\n}\nfunction limpiar() {\n  //limpia el contenido de los dos cuadros de texto \n  codigoPython.value = \"\";\n  codigoJavaScript.value = \"\";\n  mostrarAlerta(\"Los campos se limpiaron correctamente.\");\n}\nfunction copiar() {\n  //copia el codigo js generado\n  let resultado = codigoJavaScript.value;\n  if (resultado.trim() === \"\") {\n    mostrarAlerta(\"No hay código para copiar.\");\n    return;\n  }\n  navigator.clipboard.writeText(resultado).then(function () {\n    mostrarAlerta(\"Código copiado correctamente.\");\n  }).catch(function () {\n    mostrarAlerta(\"No se pudo copiar el código.\");\n  });\n}\nbtnTranspilar.addEventListener(\"click\", transpilar); // permiten ejecutar las funciones al presionar los botones \nbtnLimpiar.addEventListener(\"click\", limpiar);\nbtnCopiar.addEventListener(\"click\", copiar);\n\n//# sourceURL=webpack://transpilador-de-codigo/./src/js/app.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles/styles.css"
/*!*********************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles/styles.css ***!
  \*********************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `*{\r\n    box-sizing: border-box;\r\n}\r\nbody{\r\n    margin:0;\r\n    padding: 45px 20px;\r\n    min-height: 100vh;\r\n    font-family: 'Segoe UI',Arial,sans-serif;\r\n    color: #f8fafc;\r\n    text-align: center;\r\n    background:\r\n        radial-gradient(ellipse at 15% 15% , #312e81 0%, transparent 35%),\r\n        radial-gradient(ellipse at 85% 80% , #164e63 0%, transparent 35%),\r\n        #080d1c;\r\n        overflow-x:hidden; \r\n}\r\nh1{\r\n    font-size:clamp(30px, 5vw,48px);\r\n    font-weight: 800;\r\n    letter-spacing: 2px;\r\n    margin-bottom: 12px;\r\n    background: linear-gradient(90deg , #38dbf8, #a78bfa, #f472b6);\r\n    -webkit-background-clip: text;\r\n    color:transparent;\r\n}\r\nh2{\r\n    color:#e2e8f0;\r\n    font-size: 20px;\r\n    letter-spacing: 1px;\r\n    \r\n}\r\ntextarea{\r\n    width: 85%;\r\n    max-width: 950px;\r\n    height:230px;\r\n    padding: 22px;\r\n    border-radius: 24px;\r\n    border:1px solid #64748b66;\r\n    background: linear-gradient(145deg,#172033,#101827);\r\n    color:#e2e8f0;\r\n    font-size:15px;\r\n    font-family: Consolas,monospace;\r\n    line-height: 1.7;\r\n    resize:vertical;\r\n    outline: none;\r\n    box-shadow: \r\n        0 15px 35px #00000055,\r\n        inset 0 1px 1px #ffffff12;\r\n        transition: all 0.35s ease;\r\n}\r\ntextarea:focus{\r\n    border-color:#a78bfa;\r\n    box-shadow: \r\n    0 0 20px #8b5cf655,\r\n    0 15px 35px #00000066;\r\n    transform: translateY(-3px);\r\n}\r\n#codigoJavaScript{\r\n    border-color: #eab30888;\r\n}\r\n.botones{\r\n    margin:30px 0;\r\n    display:flex;\r\n    justify-content:center;\r\n    align-items: center;\r\n    gap:18px;\r\n    flex-wrap: wrap;\r\n}\r\nbutton{\r\n    padding:14px 30px;\r\n    border:1px solid #ffffff22;\r\n    border-radius:50px;\r\n    background: linear-gradient(120deg, #6366f1,#9333ea);\r\n    color:white;\r\n    font-size:15px;\r\n    font-weight:700;\r\n    letter-spacing: 0.5px;\r\n    cursor:pointer;\r\n    box-shadow: 0 8px 22px #6366f144;\r\n    transition:all 0.3s ease;\r\n}\r\nbutton:hover{\r\n    background: linear-gradient(120deg,#818cf8,#c084fc);\r\n    transform: translateY(-5px) scale(1.04);\r\n    box-shadow: 0 12px 30px #8b5cf677;\r\n}\r\nbutton:active{\r\n    transform: scale(0.96);\r\n}\r\n#alertas{\r\n    margin:25px auto;\r\n    width: fit-content;\r\n    max-width: 90%;\r\n    padding: 12px 25px;\r\n    border-radius: 50px;\r\n    background: #1e293b99;\r\n    border: 1px solid #38bdf855;\r\n    color: #7dd3fc;\r\n    font-size:15px;\r\n    font-weight:600;\r\n    box-shadow: 0 5px 20px #00000033;\r\n}\r\nh1,h2,textarea, .botones,#alertas{\r\n    animation:aparecer 0.8s ease both;\r\n}\r\n@keyframes aparecer{\r\n    from{\r\n        opacity: 0;\r\n        transform: translateY(18px);\r\n    }\r\n    to{\r\n        opacity: 1;\r\n        transform: translateY(0);\r\n    }\r\n}\r\n#alertas{\r\n    display: none;\r\n    width: fit-content;\r\n    max-width: 90%;\r\n    margin: 25px auto;\r\n    padding: 16px 25px;\r\n    border-radius: 18px;\r\n    font-size: 15px;\r\n    font-weight: 600;\r\n    text-align: center;\r\n    backdrop-filter: blur(15px);\r\n    animation: alertaEntrada 0.4s ease;\r\n    box-shadow: 0 8px 30px #00000044;\r\n}\r\n#alertas.error {\r\n    display: block;\r\n    color: #fecaca;\r\n    background: linear-gradient(135deg, #7f1d1d99, #450a0a99);\r\n    border: 1px solid #ef4444;\r\n    box-shadow: 0 0 20px #ef444433;\r\n}\r\n#alertas.exito {\r\n    display: block;\r\n    color: #bbf7d0;\r\n    background: linear-gradient(135deg, #14532d99, #052e1699);\r\n    border: 1px solid #22c55e;\r\n    box-shadow: 0 0 20px #22c55e33;\r\n}\r\n#alertas.info {\r\n    display: block;\r\n    color: #bae6fd;\r\n    background: linear-gradient(135deg, #07598599, #082f4999);\r\n    border: 1px solid #38bdf8;\r\n    box-shadow: 0 0 20px #38bdf833;\r\n}\r\n@keyframes alertaEntrada {\r\n    from {\r\n        opacity: 0;\r\n        transform: translateY(15px) scale(0.95);\r\n    }\r\n    to {\r\n        opacity: 1;\r\n        transform: translateY(0) scale(1);\r\n    }\r\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://transpilador-de-codigo/./src/styles/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://transpilador-de-codigo/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://transpilador-de-codigo/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/styles/styles.css"
/*!*******************************!*\
  !*** ./src/styles/styles.css ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://transpilador-de-codigo/./src/styles/styles.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://transpilador-de-codigo/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://transpilador-de-codigo/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://transpilador-de-codigo/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://transpilador-de-codigo/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://transpilador-de-codigo/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://transpilador-de-codigo/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/js/app.js");
/******/ 	
/******/ })()
;