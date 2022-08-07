import Local from './local.js';
import crearElement from './elementos.js';
import test from './test.js';

const myModal = new bootstrap.Modal(document.querySelector(".modalTest"), {focus: true});
const enviarRespuesta = document.querySelector(".enviarRespuesta");

//Obtener respuestas de las preguntas checked
function getChecked(clase,pos,alumno) {
    let check = document.querySelectorAll(clase);

    for(let i = 0; i < check.length; i++){
        if(check[i].checked){
            alumno.preguntas[pos].r.push(check[i].value);
        }
    }
}

/*limpiar input y checked*/
function limpiarInput(clase){
    let input = document.querySelectorAll(clase);

    for(let i = 0; i < input.length; i++){
        input[i].value = "";
    }
}

/*Deseleccionar los checked */
function deseleccionarChecked(clase){
    let check = document.querySelectorAll(clase);

    for(let i = 0; i < check.length; i++){
        check[i].checked = false;
    }
}

const acceso = {
    verificarExiteSesion: () =>{
        const sesion = Local.getLocalStorage("sesion");
        const dataAlumno = Local.getLocalStorage("estudiante");

        if(sesion && dataAlumno){
            const $dropdown = `
            <li class="nav-item dropdown" id="estudianteDatos">
                <a class="nav-link dropdown-toggle" href="#" id="navbarScrollingDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="true">
                    <img src="./assets/img/${dataAlumno.foto_alumno}" alt="" style="border-radius:50%; width:30px; height: 30px"> 
                </a>
                <ul class="dropdown-menu" aria-labelledby="navbarScrollingDropdown">
                    <li class="dropdown-header">${dataAlumno.nombre_alumno + dataAlumno.apellido_alumno}</li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item disabled" href="#" tabindex="-1" aria-disabled="true">${dataAlumno.cedula}</a></li>
                    <li><a class="dropdown-item disabled" href="#" tabindex="-1" aria-disabled="true">${dataAlumno.nombre_usuario_alumno}</a></li>
                    <li><a class="dropdown-item disabled" href="#" tabindex="-1" aria-disabled="true">${dataAlumno.genero}</a></li>
                    <li><a class="dropdown-item disabled" href="#" tabindex="-1" aria-disabled="true">${dataAlumno.telefono_alumno}</a></li>
                    <li><a class="dropdown-item" href="#" id="cerrarSesion">Cerrar sesion</a></li>
                </ul>
            </li>
            `;  

            document.querySelector('.navbar-nav #diffe').insertAdjacentHTML('afterend', $dropdown);
        
            const $test = crearElement("a",{
                id: 'test',
                className: 'nav-link fw-bold',
                href: '#',
                innerHTML: 'Test'
            });
            document.querySelector('.navbar-nav').appendChild($test);

            document.getElementById("login").classList.add("d-none")
            document.getElementById("loginbtn").classList.add("d-none")

            //abrir Test
            document.getElementById("test").addEventListener("click", () => myModal.show());
        
            //obtener respuestas del alumno
            enviarRespuesta.addEventListener('click',() =>{
                const alumno = test.getJson();
                alumno.then(data => {
                    data.preguntas[0].r = document.querySelector(".q1").value;
                    data.preguntas[1].r = document.querySelector(".q2").value;
                    data.preguntas[2].r = document.querySelector(".q3").value;
                    getChecked('.q4',3,data);
                    getChecked('.q5',4,data);
                    getChecked('.q6',5,data);
                    data.preguntas[6].r = document.querySelector(".q7").value;
                    data.preguntas[7].r = document.querySelector(".q8").value;
                    data.preguntas[8].r = document.querySelector(".q9").value;
                    data.preguntas[9].r = document.querySelector(".q10").value;
                    
                    console.log(data)
                    
                    //limpiar input
                    limpiarInput('.q1');
                    limpiarInput('.q2');
                    limpiarInput('.q3');
                    limpiarInput('.q7');
                    limpiarInput('.q8');
                    limpiarInput('.q9');
                    limpiarInput('.q10');
                    
                    //deseleccionar los checked
                    deseleccionarChecked('.q4');
                    deseleccionarChecked('.q5');
                    deseleccionarChecked('.q6');
                    myModal.hide();
                        
                    Swal.fire({
                        title: '¡Espera tu resultado!',
                        text: 'Suerte',
                        icon: 'success',
                        confirmButtonText: 'Aceptar'
                    })
                })
            })
        }
        else{
            document.getElementById("login").classList.remove("d-none")
            document.getElementById("loginbtn").classList.remove("d-none")
        } 
            
    },
    cerrarSesion: () =>{
        document.querySelector("#cerrarSesion").addEventListener("click", (e) => {
            Local.removeLocalStorage("sesion");
            Local.removeLocalStorage("estudiante");
            location.reload();
        });
    }
}

export default acceso;