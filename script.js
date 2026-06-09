const txt_tarea = document.querySelector("input[type='text']");
const btn_agregar = document.querySelector("input[type='button']");
const filtro_tareas = document.querySelector("select");
const lista_tareas = document.querySelector("ul");
const btn_limparTareas = document.getElementById("btn_limparTareas");
const contador = document.getElementById("contador");

// Agregar tarea
btn_agregar.addEventListener("click", () => {
    filtro_tareas.value = "Todas";
    if (txt_tarea.value.trim() !== "") {
        lista_tareas.innerHTML += `<li contenteditable="true">${txt_tarea.value} <input type="checkbox"></li>`;
        guardarLista();
        console.log(localStorage);
    }
    else {
        alert("Por favor, ingresa una tarea.");
    }
});

// función para guardar el contenido de la lista en el localStorage
const guardarLista = () => {
    if (filtro_tareas.value != "Todas") {
        filtro_tareas.value = "Todas";
        filtro_tareas.dispatchEvent(new Event("change"));
    }
    let items = lista_tareas.children;
    localStorage.clear();

    for (let index = 0; index < items.length; index++) {
        let checkbox = items[index].querySelector("input[type='checkbox']");
        let texto = items[index].textContent.trim();

        let tarea  = {
            texto: texto,
            verificado: checkbox ? checkbox.checked : false
        }

        localStorage.setItem(index.toString(), JSON.stringify(tarea));
    }
    contadorTareasPendientes();
};

// funcion que carga la lista
const cargarLista = () => {
    lista_tareas.innerHTML = '';
    let i = 0;
    
    // Mientras exista un item con esa clave
    while (localStorage.getItem(i.toString()) !== null) {
        let tarea = JSON.parse(localStorage.getItem(i.toString()));

        let checked = tarea.verificado ? "checked" : "";
        lista_tareas.innerHTML += `<li contenteditable="true">${tarea.texto} <input type="checkbox" ${checked}></li>`;
        i++;
    }
    contadorTareasPendientes();
}

// funcion que carga solo las tareas completadas
const cargarTareasCompletadas = () => {
    lista_tareas.innerHTML = '';
    let i = 0;
    
    // Mientras exista un item con esa clave
    while (localStorage.getItem(i.toString()) !== null) {

        let tarea = JSON.parse(localStorage.getItem(i.toString()));
        let checked = tarea.verificado ? "checked" : "";

        if (checked == "checked") {
            lista_tareas.innerHTML += `<li contenteditable="true">${tarea.texto} <input type="checkbox" ${checked}></li>`;
        }
        i++;
    }
}

// funcion que carga solo las tareas completadas
const cargarTareasPendientes = () => {
    lista_tareas.innerHTML = '';
    let i = 0;
    
    // Mientras exista un item con esa clave
    while (localStorage.getItem(i.toString()) !== null) {

        let tarea = JSON.parse(localStorage.getItem(i.toString()));
        let checked = tarea.verificado ? "checked" : "";

        if (checked != "checked") {
            lista_tareas.innerHTML += `<li contenteditable="true">${tarea.texto} <input type="checkbox" ${checked}></li>`;
        }
        i++;
    }
}

// filtro de tareas
filtro_tareas.addEventListener("change", () => {
    switch (filtro_tareas.value) {
        case "Completadas":
            cargarTareasCompletadas();
            contadorTareasPendientes();
            break;
        case "Pendientes":
            cargarTareasPendientes();
            contadorTareasPendientes();
            break;
        default:
            cargarLista();
            contadorTareasPendientes();
            break;
    }
});

// evento que detecte los cambios en los checkboxes
lista_tareas.addEventListener("change", (event) => {
    if (event.target.type === "checkbox") {
        guardarLista();
    }
});

// limpiar tareas completadas
btn_limparTareas.addEventListener("click", () => {
    const items = lista_tareas.querySelectorAll('li');
    
    items.forEach(li => {
        const checkbox = li.querySelector('input[type="checkbox"]');
        if (checkbox && checkbox.checked) {
            li.remove(); // Eliminar del DOM
        }
    });
    
    guardarLista();
});

// contador de tareas pendientes
const contadorTareasPendientes = () => {

    let i = 0;
    let total = 0;

    while (localStorage.getItem(i.toString()) !== null) {

        let tarea = JSON.parse(localStorage.getItem(i.toString()));
        let checked = tarea.verificado ? "checked" : "";

        if (checked != "checked") {
            total++;
        }
        i++;
    }
    contador.innerHTML = `Tareas pendientes: ${total}`;
}

// evento para borrar li con doble click
lista_tareas.addEventListener("dblclick", (event) => {
    if (event.target.tagName === "LI") {
        event.target.remove();
        guardarLista();
    }
});

// función que guarda al cerrar o refrescar
window.addEventListener("beforeunload", guardarLista);

// función que carga al iniciar la página
window.addEventListener("DOMContentLoaded", cargarLista);

console.log(localStorage);