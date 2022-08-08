import acceso from './modulos/acceso.js';
import Local from './modulos/local.js';

const listaModal = new bootstrap.Modal(document.querySelector("#listaEstudiantes"), {focus: true});
const tablaListaAlumno = document.querySelector(".tAlumnos tbody");

const cargarDatos = async () =>{
    const data = Local.getLocalStorage("estudiante");

    const alumno = await fetch(`http://localhost/Proyectos/API/test/idAllTest/${data.idAlumno}`);
    const alumnoJson = await alumno.json();
    console.log(alumnoJson);
    let template = ``;
    //valaidar que un objeto no sea vacio
    if(Object.keys(alumnoJson).length === 0){
        template = `<tr class="text-center">
                        <td colspan="4" class="alert alert-info">No hay datos de ningun test</td>
                    </tr>`;
        tablaListaAlumno.innerHTML = template;
    }else{

        //recorrer el objeto alumnoJson
       
            template += `<tr>
                            <td>${data.nombre_alumno + " " + data.apellido_alumno}</td>
                            <td>${
                                (alumnoJson.nota_final_test < 60)
                                ? `<span class='text-danger'>${alumnoJson.nota_final_test} ↓</span>`
                                : `<span class='text-success'>${alumnoJson.nota_final_test} ↑</span>`
                                }
                            </td>
                        </tr>`;

            tablaListaAlumno.innerHTML = template;
        
    }
}
document.addEventListener("DOMContentLoaded", () => {
    cargarDatos();

    acceso.verificarExiteSesion();
    acceso.cerrarSesion();
    
    document.querySelector("#nota").addEventListener('click', () =>{
        listaModal.show()
    })
});