const d = document;

export default function contactFormValidations(form){

    const $form = d.querySelector(form),
    $input = d.querySelectorAll(`${form} [required]`);

    $input.forEach(input => {
        const $span = d.createElement("span");
        $span.id = input.name;
        $span.textContent = input.title;
        $span.classList.add("text-danger", "lz-1", "d-none");
        input.insertAdjacentElement("afterend",$span);
    });

    d.addEventListener("keyup", e =>{
        if(e.target.matches(`${form} [required]`)){
            let $input = e.target,
            pattern = $input.pattern;
            if(pattern && $input.value !== ""){
                let regex = new RegExp(pattern);
                return regex.exec($input.value)
                        ? d.getElementById($input.name).classList.add("d-none")
                        : d.getElementById($input.name).classList.remove("d-none");
            }

            if(pattern){
                return $input.value === ""
                    ? d.getElementById($input.name).classList.add("d-none")
                    : d.getElementById($input.name).classList.remove("d-none");
            }
        }
    });
}

