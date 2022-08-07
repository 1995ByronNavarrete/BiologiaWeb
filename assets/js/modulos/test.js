const test = {
    getJson: async () =>{
        const testJson = await fetch("./assets/js/modulos/test.json");
        const testJsonJson = await testJson.json();
        return testJsonJson;
    },
}

export default test;