// Opciones básicas para obtener la ubicación con buena precisión
let options = {
    enableHighAccuracy: true,
    timeout: 5000,
    maximumAge: 0
};

// Intento de geolocalización si el navegador la soporta
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        success,
        error,
        options
    );
} else {
    alert("Los servicios de Geolocalización no están disponibles");
}

// Mapa centrado en la posición del usuario + ruta hacia Nova Hosting
function success(position) {

    let latitude = position.coords.latitude;
    let longitude = position.coords.longitude;

    let map = L.map('map', {
        center: [latitude, longitude],
        zoom: 16
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: 'Mi Open Street Map'
    }).addTo(map);

    L.Routing.control({
        waypoints: [
            L.latLng(latitude, longitude),      // Usuario
            L.latLng(40.476683, -3.687933)      // Nova Hosting
        ],
        language: 'es'
    }).addTo(map);
}

// Mapa centrado directamente en Nova Hosting si falla la geolocalización
function error() {

    let map = L.map('map', {
        center: [40.476683, -3.687933],
        zoom: 20
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: 'Mi Open Street Map'
    }).addTo(map);

    L.marker([40.476670, -3.687952])
        .bindTooltip('(Nova Tower) NH Nova Hosting')
        .addTo(map);
}