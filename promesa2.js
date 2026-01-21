const promesaHora = new Promise((resolve, reject) => {
    const fecha = new Date();
    const segundos = fecha.getSeconds();

    console.log("Segundos actuales:", segundos);

    if (segundos > 30) {
        if (segundos % 2 === 0) {
            resolve(`Hora actual: ${fecha.toLocaleTimeString()}`);
        } else {
            reject("Error");
        }
    } else {
        if (segundos % 2 !== 0) {
            resolve(`Hora actual: ${fecha.toLocaleTimeString()}`);
        } else {
            reject("Error");
        }
    }
});

promesaHora
    .then((hora) => {
        console.log("RESPUESTA:");
        console.log(hora);
    })
    .catch((error) => {
        console.error("ERROR:");
        console.error(error);
    });
