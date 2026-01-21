console.log("Creando promesa");

const promesaPesada = new Promise((resolve, reject) => {
    console.log("Registrando promesa");

    
    let total = 0;
    for (let i = 0; i < 1e9; i++) {
        total += i;
    }

    resolve("Listo");
});

console.log("Esperando respuesta");

promesaPesada.then((respuesta) => {
    console.log("RESPUESTA:", respuesta);
});

