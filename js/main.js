document.addEventListener("DOMContentLoaded", () => {
    // Carga y renderizado de actualizaciones desde data/actualizaciones.json
    (async function loadUpdates() {
        try {
            console.debug("Iniciando fetch de actualizaciones...");
            const res = await fetch("data/actualizaciones.json");
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();

            console.debug("Actualizaciones recibidas:", data);

            const contenedor = document.getElementById("contenedor_json");
            if (!contenedor) return console.warn("contendor_json no encontrado en esta página.");

            // Renderizar cada elemento como un `article` semántico
            data.forEach(item => {
                const article = document.createElement("article");
                article.className = "item_json";

                article.innerHTML = `
                    <h3>${item.titulo}</h3>
                    <p>${item.descripcion}</p>
                    <div class="meta"><span><strong>Categoría:</strong> ${item.categoria}</span> <small>${item.fecha}</small></div>
                `;

                contenedor.appendChild(article);
            });

        } catch (err) {
            console.error("Error cargando actualizaciones:", err);
        }
    })();
});