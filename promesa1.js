class Persona {
    constructor(nombre, apellido, edad, ciudad) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.ciudad = ciudad;
    }
}

console.log("Creando promesa");

const promesaBD = new Promise((resolve, reject) => {
    console.log("Registrando promesa");

    setTimeout(() => {
        const persona = new Persona(
            "Mario",
            "Bros",
            55,
            "Mushroom kingdom"
        );

        resolve(persona);
    }, 3000);
});

console.log("Esperando respuesta");

promesaBD.then((resultado) => {
    console.log("RESPUESTA:");
    console.log(resultado);
});
