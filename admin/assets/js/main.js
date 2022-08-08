import Local from './module/local.js';

const $tablaAlumnosEvaluar = document.querySelector('.datosAlumnosEvaluar tbody');
const modalEvaluar = new bootstrap.Modal(document.querySelector("#evaluarEstudiantes"), {focus: true});


let sesion = Local.getLocalStorage('sesionMaestro');

if(sesion){
    const datos = Local.getLocalStorage('maestro');
    document.querySelector(".img-avatar-maestro").src = `../../../assets/img/${datos.foto_maestro}`;
    document.querySelector(".img-avatar-maestro2").src = `../../../assets/img/${datos.foto_maestro}`;
    document.querySelectorAll(".nombre-maestro").forEach(elem => elem.innerHTML = `${datos.nombre_maestro}`);   
}else{
    window.location.href = '../../../index.html';
}

function getDatosAlumnos(){
    const fecha = new Date();
    const datos = {
        id_grupo: 1,
    }

    fetch("http://localhost/Proyectos/API/test/getAllStudentTest",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        }
    )
    .then(json => json.json())  
    .then(data => {
        let template = ``;
            data.forEach(alumno => {
                template += `<tr>
                                <td>${alumno.id_test}</td>
                                <td>${alumno.cedula}</td>
                                <td>${alumno.nombre_alumno}</td>
                                <td>${alumno.apellido_alumno}</td>
                                <td>${alumno.nota_final_test}</td>
                                <td>
                                <button class="btn btn-primary btn-sm btn-evaluar" data-id="${alumno.id_test}">Evaluar</button>
                                </td>
                            </tr>`;
            });

            $tablaAlumnosEvaluar.innerHTML = template;
    })
    .catch(err => console.log(err))
}

document.addEventListener('DOMContentLoaded', () => {
   getDatosAlumnos();
});


//Convertir de string a int
function convertirInt(numero){
    return parseInt(numero);
}

/*cerrar sesion*/
document.addEventListener('click', async e =>{
    
        //<a class="nav-link fw-bold evaluar disabled" href="#">Evaluar Test</a>
        if(e.target.classList.contains('btn-evaluar')){
            const id_test = e.target.dataset.id;
            modalEvaluar.show();
            const respuesta = await fetch(`http://localhost/Proyectos/API/test/getTest/${id_test}`);
            const data = await respuesta.json();

            let template = `<input type="hidden" data-id="${id_test}" class="idAsignar"/>`;

            JSON.parse(data.preguntas_notas).forEach(p => {
                template += ` <section class="col-sm-12 col-md-10 col-lg-10 mx-lg-auto p-2 m-2 bg-light">
                    <h4>${p.q}</h4>
                    <h5>Respuesta: </h5>
                    <p>${p.r}</p>
                    <div class="form-floating mb-3 w-25">
                        <input type="number" min="0" max="10" class="form-control points" id="puntaje" placeholder="Notpuntaje" value="${p.n}">
                        <label for="puntaje">Nota</label>
                    </div>
                </section>`;

            });
            document.querySelector(".evaluarEstudiantesNota").innerHTML = template;

        }

        
    if(e.target.classList.contains('asignarPuntaje')){
        let allNotas = document.querySelectorAll(".points");
        let id = document.querySelector(".idAsignar").dataset.id;
        const respuesta = await fetch(`http://localhost/Proyectos/API/test/getTest/${id}`);
        const data = await respuesta.json();
        let notas= JSON.parse(data.preguntas_notas);
        let cont = 0;

        allNotas.forEach((nota, indice) => {
            notas[indice].n = (convertirInt(nota.value) > 10) ? 10 : convertirInt(nota.value);
            cont += notas[indice].n;
        });

        const obj = {
            preguntas: JSON.stringify(notas),
            nota_final_test: cont,
            id_test: id
        };

        const update = await fetch("http://localhost/Proyectos/API/test/setTest",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(obj)
            });
        
        const dataUpdate = await update.json();
        
        if(dataUpdate.status){
            swal.fire({
                title: '¡Puntaje asignado!',
                text: 'Exitosamente',
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });

            allNotas.forEach((nota, indice) => {
               nota.value = "";
           });

            modalEvaluar.hide();

            getDatosAlumnos();
        }
    }



    if(e.target.classList.contains('cerrarSesion')){
        Local.removeLocalStorage('sesionMaestro');
        Local.removeLocalStorage('maestro');
        window.location.href = '../../../index.html';
    } 
});