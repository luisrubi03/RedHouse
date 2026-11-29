/* ========== CONFIGURACIÓN: cambia estos datos ========== */
const WHATSAPP = "50588888888";          // código de país + número, sin + ni espacios
const CORREO   = "hola@redhouse.com";
const MONEDA   = "C$";

/* ========== PRODUCTOS ==========
   imagen: ruta de tu foto (ej. "imagenes/malbec.png"). Si no existe, se muestra una botella de muestra.
   coleccion: grupo del menú lateral. tipo: filtro de los círculos.
   destacado: true muestra el producto grande dentro del arco (usa uno o dos por catálogo). */
const CATALOGOS = {
  vinos: {
    titulo: "Catálogo de vinos",
    colecciones: ["Todos", "Selección del mes", "Clásicos", "Reserva", "Espumosos"],
    filtros: ["Tintos", "Blancos", "Rosados"],
    productos: [
      { nombre: "Cabernet Sauvignon", descripcion: "Vino tinto seco, cuerpo medio.", precio: 480, imagen: "imagenes/vino1.png", coleccion: "Clásicos", tipo: "Tintos", color: "#5a1620" },
      { nombre: "Malbec Gran Reserva", descripcion: "Tinto intenso con notas de ciruela y roble.", precio: 890, imagen: "imagenes/vino2.png", coleccion: "Reserva", tipo: "Tintos", color: "#3f0f18", destacado: true },
      { nombre: "Espumoso Brut", descripcion: "Burbuja fina, seco y fresco.", precio: 650, imagen: "imagenes/vino3.png", coleccion: "Espumosos", tipo: "Blancos", color: "#d8c46c" },
      { nombre: "Sauvignon Blanc", descripcion: "Blanco seco, cítrico y ligero.", precio: 420, imagen: "imagenes/vino4.png", coleccion: "Selección del mes", tipo: "Blancos", color: "#c9c07a" },
      { nombre: "Rosado Semiseco", descripcion: "Frutos rojos, ideal para el calor.", precio: 390, imagen: "imagenes/vino5.png", coleccion: "Clásicos", tipo: "Rosados", color: "#d98a96" },
      { nombre: "Merlot Reserva", descripcion: "Tinto suave, taninos redondos.", precio: 560, imagen: "imagenes/vino6.png", coleccion: "Reserva", tipo: "Tintos", color: "#6a1b2a" }
    ]
  },
  perfumes: {
    titulo: "Catálogo de perfumes",
    colecciones: ["Todos", "Selección del mes", "Florales", "Amaderados", "Cítricos"],
    filtros: ["Mujer", "Hombre", "Unisex"],
    productos: [
      { nombre: "Rosa Nocturna", descripcion: "Eau de parfum, rosa y vainilla. 100 ml.", precio: 1450, imagen: "imagenes/perfume1.png", coleccion: "Florales", tipo: "Mujer", color: "#b84a62" },
      { nombre: "Cedro Rojo", descripcion: "Eau de parfum, cedro y ámbar. 100 ml.", precio: 1800, imagen: "imagenes/perfume2.png", coleccion: "Amaderados", tipo: "Hombre", color: "#7a2a1e", destacado: true },
      { nombre: "Cítrico Alba", descripcion: "Eau de toilette, bergamota fresca. 100 ml.", precio: 1100, imagen: "imagenes/perfume3.png", coleccion: "Cítricos", tipo: "Unisex", color: "#d9b84a" },
      { nombre: "Jazmín Oscuro", descripcion: "Eau de parfum, jazmín y almizcle. 50 ml.", precio: 1250, imagen: "imagenes/perfume4.png", coleccion: "Selección del mes", tipo: "Mujer", color: "#5a3a6a" },
      { nombre: "Vetiver Clásico", descripcion: "Eau de toilette, vetiver y madera. 100 ml.", precio: 1300, imagen: "imagenes/perfume5.png", coleccion: "Amaderados", tipo: "Hombre", color: "#3f5a3a" },
      { nombre: "Ámbar Suave", descripcion: "Eau de parfum, ámbar y canela. 50 ml.", precio: 1150, imagen: "imagenes/perfume6.png", coleccion: "Selección del mes", tipo: "Unisex", color: "#a8742a" }
    ]
  }
};

/* ========== LÓGICA ========== */
const $ = (s) => document.querySelector(s);
const estado = { cat: "vinos", coleccion: "Todos", filtros: new Set() };

function botellaMuestra(cat, color) {
  const forma = cat === "vinos"
    ? `<rect x="68" y="6" width="24" height="14" rx="2" fill="#2a1a1a"/><path d="M70 20h20v60c0 14 26 22 26 52v180c0 8-6 14-14 14H58c-8 0-14-6-14-14V132c0-30 26-38 26-52Z" fill="${color}"/><rect x="44" y="190" width="72" height="80" fill="#efe6d2"/><rect x="52" y="204" width="56" height="4" fill="${color}"/><rect x="60" y="216" width="40" height="3" fill="#bbb"/>`
    : `<rect x="62" y="6" width="36" height="34" rx="4" fill="#2a1a1a"/><rect x="74" y="40" width="12" height="14" fill="#999"/><rect x="26" y="54" width="108" height="170" rx="14" fill="${color}" opacity=".9"/><rect x="44" y="110" width="72" height="56" fill="#f3ece0"/><rect x="54" y="132" width="52" height="3" fill="${color}"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 ${cat === "vinos" ? 300 : 232}">${forma}</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function enlaceWhatsApp(texto) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

function renderPanel() {
  const c = CATALOGOS[estado.cat];
  $("#tituloCatalogo").textContent = "Catálogo";
  $("#colecciones").innerHTML = c.colecciones.map((n) =>
    `<li><button data-col="${n}" aria-current="${n === estado.coleccion}">${n}</button></li>`).join("");
  $("#filtros").innerHTML = c.filtros.map((n) =>
    `<button class="filtro" data-filtro="${n}" aria-pressed="${estado.filtros.has(n)}"><i></i>${n}</button>`).join("");
}

function renderProductos() {
  const c = CATALOGOS[estado.cat];
  const lista = c.productos.filter((p) =>
    (estado.coleccion === "Todos" || p.coleccion === estado.coleccion) &&
    (estado.filtros.size === 0 || estado.filtros.has(p.tipo)));
  $("#rejilla").innerHTML = lista.map((p) => {
    const msg = `Hola RedHouse, me interesa: ${p.nombre} (${MONEDA} ${p.precio}). ¿Está disponible?`;
    return `<article class="prod${p.destacado ? " destacado" : ""}" data-color="${p.color}">
      <div class="foto"><img src="${p.imagen}" alt="${p.nombre}" loading="lazy" data-color="${p.color}"></div>
      <h3>${p.nombre}</h3>
      <p class="desc">${p.descripcion}</p>
      <p class="precio">${MONEDA} ${p.precio.toLocaleString("es-NI")}</p>
      <a class="pedir" href="${enlaceWhatsApp(msg)}" target="_blank" rel="noopener">Pedir por WhatsApp</a>
    </article>`;
  }).join("");
  $("#vacio").hidden = lista.length > 0;
}

function cambiarCatalogo(cat) {
  estado.cat = cat; estado.coleccion = "Todos"; estado.filtros.clear();
  document.querySelectorAll(".selector button").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
  document.title = `RedHouse | ${cat === "vinos" ? "Vinos" : "Perfumes"}`;
  history.replaceState(null, "", "#" + cat);
  renderPanel(); renderProductos();
}

/* Eventos */
document.querySelector(".selector").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (b) cambiarCatalogo(b.dataset.cat);
});
$("#colecciones").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  estado.coleccion = b.dataset.col; renderPanel(); renderProductos();
});
$("#filtros").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  const n = b.dataset.filtro;
  estado.filtros.has(n) ? estado.filtros.delete(n) : estado.filtros.add(n);
  renderPanel(); renderProductos();
});
/* Si tu foto no existe todavía, usa la botella de muestra */
$("#rejilla").addEventListener("error", (e) => {
  const img = e.target;
  if (img.tagName === "IMG" && !img.dataset.fallo) {
    img.dataset.fallo = "1";
    img.src = botellaMuestra(estado.cat, img.dataset.color || "#5a1620");
    img.closest(".prod").classList.add("sin-fondo");
  }
}, true);

function alternar(btn, el, claseAbierta = "abierto") {
  btn.addEventListener("click", () => {
    const abierto = el.classList.toggle(claseAbierta);
    btn.setAttribute("aria-expanded", String(abierto));
    if (btn.id === "filtrosBtn") btn.textContent = abierto ? "Ocultar filtros" : "Ver filtros";
  });
}
alternar($("#menuBtn"), $("#nav"));
alternar($("#filtrosBtn"), $("#panelCuerpo"));
$("#nav").addEventListener("click", (e) => { if (e.target.tagName === "A") $("#nav").classList.remove("abierto"); });

/* Contacto */
const hola = "Hola RedHouse, quisiera más información sobre su catálogo.";
$("#contactoWa").href = enlaceWhatsApp(hola);
$("#flotante").href = enlaceWhatsApp(hola);
$("#contactoMail").href = `mailto:${CORREO}?subject=${encodeURIComponent("Consulta RedHouse")}&body=${encodeURIComponent(hola)}`;
$("#anio").textContent = new Date().getFullYear();

cambiarCatalogo(location.hash === "#perfumes" ? "perfumes" : "vinos");