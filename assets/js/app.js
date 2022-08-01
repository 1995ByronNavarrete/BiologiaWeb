const enviarRespuesta = document.querySelector(".enviarRespuesta");
const myModal = new bootstrap.Modal(document.querySelector(".modalTest"), {focus: true});
const listaModal = new bootstrap.Modal(document.querySelector("#listaEstudiantes"), {focus: true});
const tablaListaAlumno = document.querySelector(".tAlumnos tbody");
const modalEvaluar = new bootstrap.Modal(document.querySelector("#evaluarEstudiantes"), {focus: true});

//bloquear clicl derecho
document.oncontextmenu = () => { return false };

let alumno = {
    nombre: '',
    preguntas: [
        {
            q: '¿Qué es una célula?',
            r: '',
            puntaje: 0
        },
        {
            q: '¿Cómo se clasifican las células?',
            r: '',
            puntaje: 0
        },
        {
            q: 'Mencione 3 características de la célula animal y la célula vegetal',
            r: '',
            puntaje: 0
        },
        {
            q: '¿Qué células contienen cloroplastos?',
            r: [],
            puntaje: 0
        },
        {
            q: '¿Qué parte de la célula controla la entrada y salida de sustancias?',
            r: [],
            puntaje: 0
        },
        {
            q: '¿Dónde acumula la célula la información genética?',
            r: [],
            puntaje: 0
        },
        {
            q: '¿Qué función tienen las células en el cuerpo humano?',
            r: '',
            puntaje: 0
        },
        {
            q: '¿Qué son los organelos (mencionelos) ?',
            r: '',
            puntaje: 0
        },
        {
            q: '¿Qué función tiene el Núcleo en la célula?',
            r: '',
            puntaje: 0
        },
        {
            q: '¿Cuáles son las principales diferencias entre células animales y vegetales?',
            r: '',
            puntaje: 0
        },
    ],
    puntajeFinal: 0
}

let datosAlumos = [];
let nombre = "";

//Crear datosAlumnos LocalStorage
function crearDatosAlumos(){
    localStorage.setItem('datosAlumnos', JSON.stringify(datosAlumos));
}

if(!JSON.parse(localStorage.getItem('datosAlumnos')))
    crearDatosAlumos();

//cargar datos del localStorage
function cargarDatos(){
    let datos = localStorage.getItem('datosAlumnos');
    datosAlumos = JSON.parse(datos);
    let template = ``;

    if(datosAlumos.length === 0){
        document.querySelector(".evaluar").classList.add("disabled");

        template = `<tr class="text-center">
                        <td colspan="4" class="alert alert-info">No hay datos de ningun test</td>
                    </tr>`;
        tablaListaAlumno.innerHTML = template;
    }else{
        document.querySelector(".evaluar").classList.remove("disabled");
        datosAlumos.forEach((alumno, indice) => {
            template += `<tr>
                            <td>${alumno.nombre}</td>
                            <td>${
                                (alumno.puntajeFinal < 60) 
                                ? `<span class='text-danger'>${alumno.puntajeFinal} ↓</span>`
                                : `<span class='text-success'>${alumno.puntajeFinal} ↑</span>`
                                }
                            </td>
                            <td>
                                <button class="btn btn-primary btn-sm btn-evaluar" data-id="${indice}">Evaluar</button>
                            </td>
                            <td>
                                <button class="btn btn-danger btn-sm btn-eliminar" data-id="${indice}">Eliminar</button>
                            </td>
                        </tr>`;
        });

        tablaListaAlumno.innerHTML = template;
    }
}

cargarDatos();


//function Validar nombre con expresiones regulares
const validarNombre = (nombre) => {
    const expresion =  /^[a-zA-ZÑñáéíóúÁÉÍÓÚ ]{3,35}$/;

    return (expresion.test(nombre)) 
            ?   {
                    valido: true,
                    error: ''
                }
            :   {
                    valido: false,
                    error: 'Nombre no valido (3-30 caracteres)'
                };
}


/*Verificar informacion de la persona que hara el test*/
document.querySelector("#test").addEventListener('click',async () =>{
    const { value: nom } = await Swal.fire({
        title: 'Información Personal',
        input: 'text',
        inputLabel: 'Ingrese nombre y apellido',
        inputValue: "",
        showCancelButton: true,
      })
      
      
      if (validarNombre(nom).valido && nom !== undefined) {
          nombre = nom;
          myModal.show()
      }
      else
        Swal.fire({
            title: 'Nombre no valido (3-30 caracteres)',
            icon: 'error',
            confirmButtonText: 'Ok'
        });
})

//Obtener respuestas de las preguntas checked
function getChecked(clase,pos) {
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

/*Enviar respuesta y guardarlas para evaluarlas*/
enviarRespuesta.addEventListener('click',() =>{
    alumno.nombre = nombre;
    alumno.preguntas[0].r = document.querySelector(".q1").value;
    alumno.preguntas[1].r = document.querySelector(".q2").value;
    alumno.preguntas[2].r = document.querySelector(".q3").value;
    getChecked('.q4',3);
    getChecked('.q5',4);
    getChecked('.q6',5);
    alumno.preguntas[6].r = document.querySelector(".q7").value;
    alumno.preguntas[7].r = document.querySelector(".q8").value;
    alumno.preguntas[8].r = document.querySelector(".q9").value;
    alumno.preguntas[9].r = document.querySelector(".q10").value;

    datosAlumos.push(alumno);
    //guardar alumno en localStorage
    localStorage.setItem('datosAlumnos', JSON.stringify(datosAlumos));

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
    });

    //Cargar Datos a la tabla cada vez que se guarde
    cargarDatos();
})

//<a class="nav-link fw-bold" id="test" href="#">Test</a>
document.querySelector('.evaluar').addEventListener('click',async e =>{
    const { value: password } = await Swal.fire({
        title: 'Enter your password',
        input: 'password',
        inputLabel: 'Password',
        inputPlaceholder: 'Enter your password',
        inputAttributes: {
          maxlength: 10,
          autocapitalize: 'off',
          autocorrect: 'off'
        }
      })

      console.log(password);

        if(password === 'Zellen2022')
            listaModal.show();
        else
            Swal.fire({
                title: 'Contraseña incorrecta',
                icon: 'error',
                confirmButtonText: 'Ok'
            });
});

//Convertir de string a int
function convertirInt(numero){
    return parseInt(numero);
}

//Revisar y asignar puntajeFinal
document.addEventListener('click', async e =>{
    
    //<a class="nav-link fw-bold evaluar disabled" href="#">Evaluar Test</a>
    if(e.target.classList.contains('btn-evaluar')){
        let id = e.target.dataset.id;
   
        document.querySelector("#indiceAlumno").dataset.idAlum = id;
        //Mostramos las preguntas y ocultamos la lista
        modalEvaluar.show();
        listaModal.hide();

        //Mostramos la informacion del alumno y preguntas
        let template = ``;
        document.querySelector("#evaluarEstudiantes #evaluarEstudiantesLabel").innerHTML = `Evaluar Test de ${datosAlumos[id].nombre} (10pts cada pregunta)`;
        datosAlumos[id].nombre;
        datosAlumos[id].preguntas.forEach((p, indice) => {
            template += `
            <section class="col-sm-12 col-md-10 col-lg-10 mx-lg-auto p-2 m-2 bg-light">
                <h4>${p.q}</h4>
                <h5>Respuesta: </h5>
                <p>${p.r}</p>
                <div class="form-floating mb-3 w-25">
                    <input type="number" min="0" max="10" class="form-control points" id="puntaje" placeholder="Notpuntaje" value="${p.puntaje}">
                    <label for="puntaje">Nota</label>
                </div>
            </section>
            `;
        });

        document.querySelector(".evaluarEstudiantesNota").innerHTML = template;
    }

    if(e.target.classList.contains('asignarPuntaje')){
        
        let id = document.querySelector("#indiceAlumno").dataset.idAlum;
        let allNotas = document.querySelectorAll(".points");
        let cont = 0;
        allNotas.forEach((nota, indice) => {
            datosAlumos[id].preguntas[indice].puntaje = (convertirInt(nota.value) > 10) ? 10 : convertirInt(nota.value);
            cont += datosAlumos[id].preguntas[indice].puntaje;
        });

        datosAlumos[id].puntajeFinal = cont;
         //guardar alumno en localStorage
        localStorage.setItem('datosAlumnos', JSON.stringify(datosAlumos));

        swal.fire({
            title: '¡Puntaje asignado!',
            text: 'Exitosamente',
            icon: 'success',
            confirmButtonText: 'Aceptar'
        });

        //Limpio el formulario
        allNotas.forEach((nota, indice) => {
            nota.value = "";
        });

        modalEvaluar.hide();
        
        cargarDatos();
        listaModal.show();
    }

    if(e.target.classList.contains('btn-eliminar')){
        let id = e.target.dataset.id;
        datosAlumos.splice(id,1);
        localStorage.setItem('datosAlumnos', JSON.stringify(datosAlumos));
        cargarDatos();
    }
});
