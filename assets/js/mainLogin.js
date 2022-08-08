import contactFormValidations from "./modulos/validacionesForm.js";
import Local from "./modulos/local.js";

const d = document;
const registroAlumno = new bootstrap.Modal(d.querySelector("#registroAlumno"), { focus: true });

if(Local.getLocalStorage("sesionMaestro")) window.location.href = "../../../admin/index.html";
if(Local.getLocalStorage("sesion")) window.location.href = "index.html";

contactFormValidations(".form-login");
contactFormValidations(".form-estudiante");

 d.addEventListener("submit", async e =>{
        e.preventDefault();
        const $form = e.target;
        
        if(e.target.classList.contains('form-login')){
            let tipo = d.querySelector(`.form-login [name=tipoEstatus]`).value;
            let estado;
            
            if(tipo == "est") estado = 'est-';
            else if(tipo == "mae") estado = 'mae-';
            else estado = 'adm-';

            const dataEstudianteLogin = {
                user: estado + d.querySelector(`.form-login [name=nombreUsuario]`).value,
                pass: d.querySelector(`.form-login [name=password]`).value
            };

            const dataEstudiante = await fetch("http://localhost/Proyectos/API/acceso/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dataEstudianteLogin)
            });
            const dataEstudianteJson = await dataEstudiante.json();
            if(dataEstudianteJson.acceso === true){
                if(estado == "est-"){
                    Local.setLocalStorage("sesion", dataEstudianteJson.acceso);
                    Local.setLocalStorage("estudiante", dataEstudianteJson);
                    $form.reset();
                    registroAlumno.hide();
                    window.location.href = "index.html";
                }
                else{
                    Local.setLocalStorage("sesionMaestro", dataEstudianteJson.acceso);
                    Local.setLocalStorage("maestro", dataEstudianteJson);
                    window.location.href = "../../../admin/index.html";
                }
            }else if(dataEstudianteJson.coinciden == 'no'){
                Swal.fire({
                    title: "Error",
                    text: "El usuario o contraseña no coinciden",
                    icon: "error",
                    confirmButtonText: "Aceptar"
                });
            }else{
                Swal.fire({
                    title: "Error",
                    text: "No se pudo iniciar sesión",
                    icon: "error",
                    confirmButtonText: "Aceptar"
                });

            }
        }

        if(e.target.classList.contains('form-estudiante')){
            const dataEstudianteRegistro = {
                cedula: d.querySelector(`.form-estudiante [name=cedula]`).value,
                nombre_alumno: d.querySelector(`.form-estudiante [name=nombre]`).value,
                apellido_alumno: d.querySelector(`.form-estudiante [name=apellido]`).value,
                genero: d.querySelector(`.form-estudiante [name=genero]`).value,
                telefono_alumno: d.querySelector(`.form-estudiante [name=telefono]`).value,
                nombre_usuario_alumno: 'est-' + d.querySelector(`.form-estudiante [name=nombreUsu]`).value,
                password: d.querySelector(`.form-estudiante [name=pass]`).value,
                correo_alumno: d.querySelector(`.form-estudiante [name=email]`).value,
                fecha_nacimiento: d.querySelector(`.form-estudiante [name=fechaNacimiento]`).value,
                municipio_id_municipio: d.querySelector(`.form-estudiante [name=municipio]`).value,
            };

            registroAlumno.hide();
            
            const response = await fetch("http://localhost/Proyectos/API/acceso/registro", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dataEstudianteRegistro)
            });
    
            const data = await response.json();
            if(data.exito === "existe"){
                Swal.fire({
                    title: "Error",
                    text: "El usuario ya existe",
                    icon: "error",
                    confirmButtonText: "Ok"
                });
            } 
            else if(data.exito){
                Swal.fire({
                    title: "Registro exitoso",
                    text: "Se ha registrado correctamente",
                    icon: "success",
                    confirmButtonText: "Aceptar"
                });

                $form.reset();
            }else if(data.exito === false) 
                console.log(data);
        }

})
