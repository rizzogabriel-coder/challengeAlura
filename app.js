// Array para guardar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, ingresa un nombre válido.");
        return;
    }

    amigos.push(nombre);
    input.value = "";
    input.focus();

    actualizarContador();
}

// Función para sortear un amigo y eliminarlo de la lista
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No hay amigos en la lista para sortear.");
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSecreto}</strong> 🎉</li>`;

    // Eliminar al amigo sorteado
    amigos.splice(indiceAleatorio, 1);

    actualizarContador();

    // Mensaje especial si ya no quedan amigos
    if (amigos.length === 0) {
        resultado.innerHTML += `<li>✅ ¡Todos los amigos ya fueron sorteados!</li>`;
    }
}

// Función para actualizar el contador visible
function actualizarContador() {
    const contador = document.getElementById("contador");
    contador.textContent = `Quedan ${amigos.length} amigo${amigos.length !== 1 ? "s" : ""} para sortear.`;
}

