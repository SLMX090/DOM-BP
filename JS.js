// ESTO ES TU JAVASCRIPT

// 1. SELECCIONAR: Guardamos los objetos HTML en variables
const titulo = document.getElementById('titulo');
const Parrafo = document.querySelector('.descripcion');
const parrafo = document.querySelector('#miParrafo');
//también se puede definir por ID, y quedaria así:
//const parrafo = document.getElementById('miParrafo');
const boton = document.getElementById('miBoton');

// Variable de control (estado)
let estaActivado = false;

let contadorDeClics = 0;

// 2 y 3. EVENTOS Y MANIPULACIÓN: 
// Le decimos al botón que escuche el evento 'click'
boton.addEventListener('click', function() {
    
    // Usamos lógica de programación básica (un if/else)
    if (estaActivado === false) {
        // Modificamos el texto
        titulo.textContent = "¡JavaScript ha tomado el control!";
        Parrafo.textContent = "El estado ahora es: Activado.";
        
        // Modificamos los estilos CSS directamente
        titulo.style.color = "blue";
        //document.body.style.backgroundColor = "#e0f7fa"; // Cambia el fondo de toda la página
        
        estaActivado = true;
    } else {
        // Revertimos los cambios
        titulo.textContent = "Hola, soy un texto estático";
        Parrafo.textContent = "Este texto cambiará cuando presiones el botón.";
        
        titulo.style.color = "black";
        //document.body.style.backgroundColor = "white";
        
        estaActivado = false;
    }
})

boton.addEventListener('click', function() {
    
    // FUNCIÓN BÁSICA 1: .classList.toggle()
    // Si el body no tiene la clase 'tema-oscuro', se la pone. Si ya la tiene, se la quita.
    // Es perfecto para hacer botones de "Modo oscuro / Modo claro"
    document.body.classList.toggle('tema-oscuro');


    // FUNCIÓN BÁSICA 2: document.createElement()
    // Creamos una etiqueta <p> completamente nueva que no existe en el HTML
    const nuevoElemento = document.createElement('p');
    
    // Le damos contenido y una clase CSS a nuestro nuevo elemento
    contadorDeClics++;
    nuevoElemento.textContent = "Has hecho clic " + contadorDeClics + " veces.";
    nuevoElemento.classList.add('mensaje-nuevo');


    // FUNCIÓN BÁSICA 3: .appendChild()
    // Hasta este punto, 'nuevoElemento' existe en la memoria, pero no en la pantalla.
    // appendChild lo inyecta al final del 'contenedor' (el <div>)
    contenedor.appendChild(nuevoElemento);


    // FUNCIÓN BÁSICA 4: .remove()
    // Vamos a eliminar el párrafo original la primera vez que hagamos clic
    if (parrafo) {
        parrafo.remove(); // ¡Adiós de la pantalla y del HTML!
    }
    
    // Cambiamos el texto del botón
    boton.textContent = "¡Sigue haciendo clic!";
})

// 1. SELECCIONAMOS LOS ELEMENTOS
const cajaTarea = document.getElementById('cajaTarea');
const btnAgregarTarea = document.getElementById('btnAgregarTarea');
const listaTareas = document.getElementById('listaTareas');

// 2. ESCUCHAMOS EL CLIC
btnAgregarTarea.addEventListener('click', function() {
    
    // Leemos lo que el usuario escribió usando .value
    const textoDelUsuario = cajaTarea.value;

    // Pequeña validación: que no esté vacío
    if (textoDelUsuario === "") {
        alert("¡No puedes agregar una tarea vacía!");
        return; // Esto detiene la función aquí mismo
    }

    // Usamos innerHTML y las comillas invertidas (backticks: ` `) 
    // += significa "conserva lo que ya tenías y agrégale esto al final"
    listaTareas.innerHTML += `
        <li style="margin-bottom: 10px;">
            <strong>Tarea:</strong> ${textoDelUsuario} 
            <button class="btn-borrar">X</button>
        </li>
    `;

    // Limpiamos la caja de texto devolviendo su .value a un texto en blanco
    cajaTarea.value = "";
})
// 3. DELEGACIÓN DE EVENTOS PARA BORRAR TAREAS
// Le ponemos el evento al "Padre" (la lista <ul> completa)
listaTareas.addEventListener('click', function(evento) {
    
    // 'evento.target' nos dice exactamente qué elemento hijo recibió el clic
    const elementoClickeado = evento.target;

    // Preguntamos: ¿El elemento al que le di clic tiene la clase 'btn-borrar'?
    if (elementoClickeado.classList.contains('btn-borrar')) {
        
        // Si es así, buscamos a su "papá" directo (la etiqueta <li>) 
        const tareaCompleta = elementoClickeado.parentElement;
        
        // Y lo borramos de la pantalla
        tareaCompleta.remove();
    }
})
;