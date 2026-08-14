document.addEventListener("DOMContentLoaded", () => {

    // Carga dinámica de la galería desde el JSON
    (async function loadGallery() {
        try {
            const res = await fetch("../data/galeria.json");
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();

            const contenedor = document.getElementById("contenedor_galeria");
            if (!contenedor) return console.warn("contenedor_galeria no presente en esta página.");

            // Renderizado de cada imagen como figure + figcaption
            data.forEach(item => {
                const figure = document.createElement("figure");
                figure.className = "item_galeria";

                figure.innerHTML = `
                    <img src="${item.imagen}" alt="${item.titulo}">
                    <figcaption><h3>${item.titulo}</h3></figcaption>
                `;

                contenedor.appendChild(figure);
            });

        } catch (err) {
            console.error("Error cargando galería:", err);
        }
    })();
});