const menuToggle= document.getElementById("menu-toggle");
const navegador = document.querySelector(".nav-menu");


function mostrarMenu(){

  menuToggle.addEventListener('click', () =>{

    navegador.classList.toggle("active");
  });
}

mostrarMenu();

var lenguajeDeProgramacion = "JavaScript";

console.log(lenguajeDeProgramacion[0]);

// // Referencia al input//
// const inputTarea= document.getElementById('input-tarea');

// // Area de descripcion
// const descripcionTarea= document.getElementById('descripcion-tarea');

// //Lista de tareas
// const listaTarea=document.querySelector('.lista-tarea');

// // Mensaje dinamico
// const advertencia=document.getElementById('mensaje');

// //Boton de agregar
// const botonAgregar=document.getElementById('btn-añadir');


// let temporizador;

// // Funcion central //
// function agregarTarea(){

//     const textoTarea= inputTarea.value.trim();
//     const textoDescripcion= descripcionTarea.value.trim()

//     // Validacion input tarea y descripcion//

//     if(textoTarea === '' ){

//         advertencia.classList.remove('oculto');
//         clearTimeout(temporizador);
        
//         temporizador= setTimeout(()=>{
//             advertencia.classList.add('oculto');
//         },6000);
//         return;

// }
//  advertencia.classList.add('oculto');

//  // <li> //
//         const li= document.createElement('li');
//         li.classList.add('item-tarea');

// // Checkbox // 
//     const checkbox= document.createElement('input')
//         checkbox.type='checkbox';

//         // Contenedor texto
//     const contenedortexto= document.createElement('div')

//      // Titulo tarea //
//     const spanTexto=document.createElement('span');
//     spanTexto.textContent= textoTarea;
//     contenedortexto.appendChild(spanTexto);

//     if(textoDescripcion !==''){
//         const p = document.createElement('p');
//         p.textContent= textoDescripcion;
//         contenedortexto.appendChild(p);
//     }


//     checkbox.addEventListener('change', ()=>{
//         spanTexto.classList.toggle('completada');

//     });

//     // Boton de eliminar //

//     const botonEliminar=document.createElement('button');
//     botonEliminar.textContent='Elminar'
//     botonEliminar.classList.add('btn-eliminar');

//     botonEliminar.addEventListener('click',()=>{
//         li.remove();
//     });

//     li.appendChild(checkbox);
//     li.appendChild(contenedortexto);
//     li.appendChild(botonEliminar);
//     listaTarea.appendChild(li);

//     inputTarea.value='';
//     inputTarea.focus();
//     descripcionTarea.value='';

// }

// botonAgregar.addEventListener('click', agregarTarea);