
// Inicializa mapa
const map = L.map('map').setView([0, 0], 2);

// Adiciona camada base
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap'
}).addTo(map);

// Exemplo de chamada à API OpenSky (pública)
async function getFlights() {
  const url = "https://opensky-network.org/api/states/all";
  const res = await fetch(url);
  const data = await res.json();

  data.states.slice(0, 20).forEach(flight => {
    const lat = flight[6];
    const lon = flight[5];
    if(lat && lon){
      L.marker([lat, lon]).addTo(map)
        .bindPopup(`<b>Voo:</b> ${flight[1] || "Desconhecido"}<br>
                    <b>Origem:</b> ${flight[2] || "N/A"}<br>
                    <b>Altitude:</b> ${flight[7] || "?"} m`);
    }
  });
}

getFlights();
setInterval(getFlights, 15000); // atualiza a cada 15s