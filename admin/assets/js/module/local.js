const Local = {
    existeLocalStorage: (name) =>{
        return localStorage.getItem(name)
        ? localStorage.getItem(name)
        : null;
    },
    setLocalStorage: (name, value) =>{
        localStorage.setItem(name, JSON.stringify(value));
    },
    getLocalStorage: (name) =>{
        return JSON.parse(localStorage.getItem(name));
    },
    removeLocalStorage: (name) =>{
        localStorage.removeItem(name);
    },
    clearLocalStorage: () =>{
        localStorage.clear();
    }
}

export default Local;