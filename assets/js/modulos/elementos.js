export default function(name, obj){
    const $elem = document.createElement(name);
    let valor;

    for(let key in obj){
        if(key.indexOf("data_bs_") > -1){
            valor = key.split("_")[2];
        }

        if(key === "className"){
            obj[key].split(" ").forEach(clase => {
                $elem.classList.add(clase);
            });
        }else if(key === "innerHTML"){
            $elem.innerHTML = obj[key];
        }else if(key === `data_bs_${valor}`){
            $elem.setAttribute(remplazar(key,'_','-'), obj[key]);
        }
        else
            $elem.setAttribute(key, obj[key]);
    }
    
    return $elem;
}

function remplazar(str, search, replacement) {
    return str.replace(new RegExp(search, 'g'), replacement);
}