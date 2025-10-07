// EJERCICIO 1:
// Añadir dos elementos `<li>` a un `<ul>` (Desde JS), y unirlos al DOM de tu página HTML
//     Métodos:
//     - innerHTML
//     - appendChild()
//     - createElement()
//     - createAttribute()
//     - createTextNode()

const lista = document.getElementById ("lista");

const texto = document.createTextNode ("Elemento 1")
const texto2 = document.createTextNode ("Elemento 2");

const li = document.createElement("li");
const li2 = document.createElement ("li");

const atributo = document.createAttribute("class");
atributo.value = "item";
const atributo2 = document.createAttribute("class");
atributo2.value = "item";

li.appendChild (texto);
li2.appendChild (texto2);

lista.appendChild (li);
lista.appendChild (li2);

// EJERCICIO 1 bis:
// Nota (ejercicio avanzado): pensar el caso de añadir datos de un 
// array de tareas de tamaño indeterminado (los datos ya están dentro del
//  array)
// 

const tareas = ["comprar","barrer","alimentar gato","colada"];
const lista2 = document.getElementById ("lista2");

tareas.forEach (tarea => { //.forEach = para cada tarea de esta lista de tareas añade esto en el HTML
    const li = document.createElement("li");
    li.textContent = tarea;
    lista.appendChild(li);
});
