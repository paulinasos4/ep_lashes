const services = [
  // Pestanas
  { id: "p-classicas", group: "pestanas", name: "Pestañas clásicas", price: 900 },
  { id: "p-2d", group: "pestanas", name: "Volumen 2D", price: 1000 },
  { id: "p-3d", group: "pestanas", name: "Volumen 3D", price: 1100 },
  { id: "p-mega", group: "pestanas", name: "Mega volumen", price: 1200 },
  { id: "p-rimel", group: "pestanas", name: "Efecto rimel", price: 1250 },
  { id: "p-foxy", group: "pestanas", name: "Efecto foxy", price: 1300 },

  // Mantenimiento
  { id: "m-classicas", group: "mantenimiento", name: "Mantenimiento clasicas", price: 700 },
  { id: "m-2d", group: "mantenimiento", name: "Mantenimiento volumen 2D", price: 800 },
  { id: "m-3d", group: "mantenimiento", name: "Mantenimiento volumen 3D", price: 800 },
  { id: "m-mega", group: "mantenimiento", name: "Mantenimiento mega volumen", price: 900 },
  { id: "m-rimel", group: "mantenimiento", name: "Mantenimiento efecto rimel", price: 950 },
  { id: "m-foxy", group: "mantenimiento", name: "Mantenimiento efecto foxy", price: 950 },

  // Cejas y extras
  { id: "c-diseno", group: "cejas", name: "Diseño y perfilado", price: 300 },
  { id: "c-henna", group: "cejas", name: "Diseño y perfilado con henna", price: 450 },
  { id: "r-propio", group: "cejas", name: "Retiro de pestañas", price: 250 },
  { id: "r-otro", group: "cejas", name: "Retiro de otro colega", price: 300 },
];

const refs = {
  pestanas: document.getElementById("group-pestanas"),
  mantenimiento: document.getElementById("group-mantenimiento"),
  cejas: document.getElementById("group-cejas"),
  selectedList: document.getElementById("selected-list"),
  totalPrice: document.getElementById("total-price"),
  clientName: document.getElementById("client-name"),
  businessPhone: document.getElementById("business-phone"),
  helperText: document.getElementById("helper-text"),
  whatsappBtn: document.getElementById("whatsapp-btn"),
};

function money(value) {
  return `$${value.toLocaleString("es-UY")}`;
}

function renderServices() {
  services.forEach((service) => {
    const item = document.createElement("div");
    item.className = "service-item";
    item.innerHTML = `
      <label for="${service.id}">
        <input id="${service.id}" type="checkbox" data-service="${service.id}" />
        ${service.name}
      </label>
      <span class="price">${money(service.price)}</span>
    `;
    refs[service.group].appendChild(item);
  });
}

function getSelectedServices() {
  return services.filter((service) => {
    const input = document.getElementById(service.id);
    return input && input.checked;
  });
}

function updateSummary() {
  const selected = getSelectedServices();
  refs.selectedList.innerHTML = "";

  if (!selected.length) {
    refs.selectedList.innerHTML = '<li class="placeholder">Todavía no seleccionaste servicios.</li>';
    refs.totalPrice.textContent = "$0";
    return;
  }

  let total = 0;
  selected.forEach((service) => {
    total += service.price;
    const li = document.createElement("li");
    li.innerHTML = `<span>${service.name}</span><strong>${money(service.price)}</strong>`;
    refs.selectedList.appendChild(li);
  });

  refs.totalPrice.textContent = money(total);
}

function sanitizePhone(rawPhone) {
  return rawPhone.replace(/\D/g, "");
}

function openWhatsApp() {
  const selected = getSelectedServices();
  const phone = sanitizePhone(refs.businessPhone.value.trim());
  const clientName = refs.clientName.value.trim() || "Cliente";

  if (!phone || !selected.length) {
    refs.helperText.textContent = "Necesitás cargar WhatsApp y seleccionar al menos un servicio.";
    return;
  }

  const serviceLines = selected.map((service) => `- ${service.name}: ${money(service.price)}`).join("\n");
  const total = selected.reduce((acc, service) => acc + service.price, 0);
  const message = `Hola EP Lashes! Soy ${clientName}.\n\nQuiero agendar:\n${serviceLines}\n\nTotal estimado: ${money(total)}\n\nAdiós rimel, hola pestañas.`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}

document.addEventListener("change", (event) => {
  if (event.target.matches('input[type="checkbox"][data-service]')) {
    updateSummary();
  }
});

refs.whatsappBtn.addEventListener("click", openWhatsApp);

renderServices();
updateSummary();
