/* ==========================================================================
   BASE DE DATOS DINÁMICA DEL MENÚ (JSON Local)
   ========================================================================== */
const menuData = {
  entradas: [
    { title: "Carpaccio de Res Premium", price: "$18", desc: "Láminas finas de lomo, alcaparras, virutas de parmesano y aceite de trufa.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400&auto=format&fit=crop" },
    { title: "Tartar de Atún Rojo", price: "$22", desc: "Atún aleta azul, aguacate, sésamo y emulsió de maracuyá.", img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=400&auto=format&fit=crop" },
    { title: "Empanadas de Pulpo y Camarón", price: "$15", desc: "Tres unidades artesanales fritas al momento con alioli de ajo negro.", img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=400&auto=format&fit=crop" },
    { title: "Tabla de Quesos de Autor", price: "$26", desc: "Selección de 5 quesos madurados, frutos secos y mermelada casera de higo.", img: "https://images.unsplash.com/photo-1631379578550-7038263db699?q=80&w=400&auto=format&fit=crop" },
    { title: "Ceviche Mixto Tradicional", price: "$19", desc: "Pesca del día, camarón, leches de tigre artesanal y camote glaseado.", img: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?q=80&w=400&auto=format&fit=crop" },
    { title: "Croquetas de Jamón Ibérico", price: "$14", desc: "Cremosa bechamel con crocante de jamón serrano ibérico (6 pzas).", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=400&auto=format&fit=crop" },
    { title: "Burrata Fresca & Tomates Rostizados", price: "$17", desc: "Servido con pesto de albahaca fresca y reducción de aceto balsámico.", img: "https://images.unsplash.com/photo-1592417817098-8f3d6ef23a81?q=80&w=400&auto=format&fit=crop" },
    { title: "Sopa de Marisco & Azafrán", price: "$16", desc: "Fondo denso de mariscos locales infusionado con azafrán español.", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=400&auto=format&fit=crop" }
  ],

  principales: {
    carnes: [
      { title: "Tomahawk Prime (1kg)", price: "$75", desc: "Corte madurado durante 45 días, servido con espárragos y papas rústicas.", img: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=400&auto=format&fit=crop" },
      { title: "Ribeye a la Leña (400g)", price: "$42", desc: "Jugoso corte con mantequilla de hierbas finas y vegetales asados.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400&auto=format&fit=crop" },
      { title: "Lomo Fino en Reducción de Oporto", price: "$35", desc: "Lomo de res sellado a fuego lento acompañado de puré trufado.", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=400&auto=format&fit=crop" },
      { title: "Picaña Prime al Carbón", price: "$32", desc: "Corte tradicional brasileño sazonado con sal marina fina y chimichurri.", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400&auto=format&fit=crop" },
      { title: "Costillas BBQ Ahumadas", price: "$28", desc: "Costillar de cerdo bañado en salsa artesanal ahumada durante 8 horas.", img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=400&auto=format&fit=crop" },
      { title: "Corte New York Strip", price: "$38", desc: "Textura firme y gran sabor, acompañado de camotes fritos.", img: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?q=80&w=400&auto=format&fit=crop" }
    ],
    hamburguesas: [
      { title: "AURA Truffle Burger", price: "$20", desc: "200g de Angus, queso Gruyère, cebolla caramelizada y alioli de trufa.", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&auto=format&fit=crop" },
      { title: "BBQ Bacon Smash", price: "$18", desc: "Doble carne smash, queso Cheddar madurado, tocineta crujiente y BBQ.", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=400&auto=format&fit=crop" },
      { title: "Burger de Costilla Desmenuzada", price: "$19", desc: "Costilla de res en cocción lenta, coleslaw casero y pepinillos.", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400&auto=format&fit=crop" },
      { title: "Veggie Portobello Burger", price: "$16", desc: "Hongo Portobello marinado, queso de cabra, rúcula y tomate seco.", img: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?q=80&w=400&auto=format&fit=crop" },
      { title: "Chicken Crispy Deluxe", price: "$17", desc: "Pechuga empanizada en panko, queso Gouda y mayonesa picante Sriracha.", img: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?q=80&w=400&auto=format&fit=crop" },
      { title: "Monster Double Cheese", price: "$22", desc: "300g de carne, triple queso, huevo frito, tocineta y salsa especial.", img: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=400&auto=format&fit=crop" }
    ],
    pastas: [
      { title: "Fettuccine Frutti di Mare", price: "$24", desc: "Pasta fresca, camarones, calamares y mejillones en salsa de tomate marinos.", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=400&auto=format&fit=crop" },
      { title: "Raviolis de Langosta", price: "$27", desc: "Rellenos de langosta fresca en salsa cremosa de azafrán.", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=400&auto=format&fit=crop" },
      { title: "Spaghetti Carbonara Auténtica", price: "$20", desc: "Guanciale, yema de huevo, queso Pecorino Romano y pimienta negra.", img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=400&auto=format&fit=crop" },
      { title: "Rigatoni al Pesto & Burrata", price: "$21", desc: "Pesto tradicional genovés, piñones tostados y una burrata entera.", img: "https://images.unsplash.com/photo-1621996346565-e3def6164299?q=80&w=400&auto=format&fit=crop" },
      { title: "Lasagna de Res Tradicional", price: "$19", desc: "Capas de pasta casera, boloñesa concentrada y queso gratinado.", img: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?q=80&w=400&auto=format&fit=crop" },
      { title: "Penne all'Arrabbiata", price: "$17", desc: "Salsa de tomate italiano San Marzano, ajo, peperoncino y albahaca.", img: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=400&auto=format&fit=crop" }
    ],
    pollo: [
      { title: "Pechuga en Salsa de Almendras", price: "$21", desc: "Pechuga jugosa en suave crema de almendras tostadas y vino blanco.", img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400&auto=format&fit=crop" },
      { title: "Pollo al Curry Indio", price: "$20", desc: "Trozos de pollo marinados en especias, servidos con arroz Basmati.", img: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?q=80&w=400&auto=format&fit=crop" },
      { title: "Supreme de Pollo Trufado", price: "$23", desc: "Rellena de espinacas y queso ricotta con fina salsa de trufa.", img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?q=80&w=400&auto=format&fit=crop" },
      { title: "Pollo Orgánico Rostizado", price: "$19", desc: "Medio pollo marinado con hierbas provenzales y papas al horno.", img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=400&auto=format&fit=crop" },
      { title: "Milanesa de Pollo Parmigiana", price: "$18", desc: "Empanizada, cubierta de salsa napolitana y queso Mozzarella fundido.", img: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?q=80&w=400&auto=format&fit=crop" },
      { title: "Skewers de Pollo Teriyaki", price: "$17", desc: "Brochetas a la parrilla glaseadas con salsa teriyaki casera y sésamo.", img: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=400&auto=format&fit=crop" }
    ],
    tipica: [
      { title: "Asado Criollo Gourmet", price: "$28", desc: "Selección de cortes locales, chorizo artesanal, yuca y guacamole.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=400&auto=format&fit=crop" },
      { title: "Seco de Chivo Tradicional", price: "$22", desc: "Guiso estofado lentamente con chicha de jora, servido con arroz amarillo.", img: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?q=80&w=400&auto=format&fit=crop" },
      { title: "Pabellón Gourmet", price: "$19", desc: "Carne mechada, caraotas negras, tajadas fritas y queso fresco.", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400&auto=format&fit=crop" },
      { title: "Ají de Gallina de Autor", price: "$20", desc: "Pechuga desmenuzada en crema de ají amarillo, nueces y aceitunas.", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=400&auto=format&fit=crop" },
      { title: "Tacos de Cochinita Pibil", price: "$18", desc: "Cerdo marinado en achiote, cebolla morada curtida y tortillas hechas a mano.", img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=400&auto=format&fit=crop" },
      { title: "Bandeja Campestre AURA", price: "$26", desc: "Corte de res, chicharrón crujiente, huevo, arepa, frijoles y aguacate.", img: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=400&auto=format&fit=crop" }
    ],
    pizzas: [
      { title: "Pizza Trufada & Prosciutto", price: "$22", desc: "Base blanca, queso Mozzarella fior di latte, prosciutto di Parma y trufa.", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400&auto=format&fit=crop" },
      { title: "Margherita Napolitana", price: "$16", desc: "Salsa San Marzano, Mozzarella fresca, albahaca y aceite oliva EVOO.", img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=400&auto=format&fit=crop" },
      { title: "Quattro Formaggi Exclusiva", price: "$20", desc: "Gorgonzola, Parmigiano Reggiano, Mozzarella y Fontina suave.", img: "https://images.unsplash.com/photo-1573821663912-569905455b1c?q=80&w=400&auto=format&fit=crop" },
      { title: "Pepperoni & Miel Picante", price: "$19", desc: "Pepperoni artesanal crujiente infundido con un toque de miel picante.", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=400&auto=format&fit=crop" },
      { title: "Frutti di Mare Pizza", price: "$24", desc: "Camarones, calamares, ajo rostizado y perejil sobre masa madre.", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400&auto=format&fit=crop" },
      { title: "Veggie Rustica", price: "$17", desc: "Vegetales a la parrilla, aceitunas negras, rúcula y tomate seco.", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=400&auto=format&fit=crop" }
    ],
    mariscos: [
      { title: "Pulpo a la Parrilla", price: "$32", desc: "Tentáculo de pulpo braseado, servido sobre puré de camote y pimentón.", img: "https://images.unsplash.com/photo-1545247181-516773cae754?q=80&w=400&auto=format&fit=crop" },
      { title: "Salmón en Crosta de Hierbas", price: "$29", desc: "Filete de salmón salvaje con costra crujiente de hierbas y risotto de limón.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=400&auto=format&fit=crop" },
      { title: "Camarones al Ajillo & Vino", price: "$26", desc: "Camarones gigantes salteados en ajo silvestre, guindilla y vino blanco.", img: "https://images.unsplash.com/photo-1559742811-822863c46f83?q=80&w=400&auto=format&fit=crop" },
      { title: "Langosta Termidor", price: "$48", desc: "Cola de langosta horneada en cremosa salsa con queso Grana Padano.", img: "https://images.unsplash.com/photo-1553240799-36bbf332a5c3?q=80&w=400&auto=format&fit=crop" },
      { title: "Atún Sellado en Sésamo", price: "$28", desc: "Lomo de atún sellado (Raro), acompañado de wok de vegetales frescos.", img: "https://images.unsplash.com/photo-1501595091296-3aa970afb3ff?q=80&w=400&auto=format&fit=crop" },
      { title: "Parrillada de Mariscos AURA", price: "$55", desc: "Pulpo, camarones, calamares y langostinos ideales para compartir (2 personas).", img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=400&auto=format&fit=crop" }
    ]
  },

  bebidas: {
    refrescos: [
      { title: "Agua de Manantial con Gas", price: "$4", desc: "750ml cristal embotellada en origen.", img: "https://images.unsplash.com/photo-1523362628745-0c100150b504?q=80&w=400&auto=format&fit=crop" },
      { title: "Gaseosas Artesanales", price: "$5", desc: "Sabores: Cola Premium, Limón y Jengibre.", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=400&auto=format&fit=crop" },
      { title: "Tónica Premium Indian", price: "$5", desc: "Ideal para maridar.", img: "https://images.unsplash.com/photo-1598614187854-26a60e982dc4?q=80&w=400&auto=format&fit=crop" }
    ],
    jugos: [
      { title: "Jugo de Maracuyá & Menta", price: "$6", desc: "100% fruta natural sin azúcar añadida.", img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=400&auto=format&fit=crop" },
      { title: "Naranjada con Romero", price: "$6", desc: "Naranja recién exprimida e infusión de romero.", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=400&auto=format&fit=crop" },
      { title: "Limonada de Coco & Jengibre", price: "$7", desc: "Cremosa mezcla de leche de coco y limón verde.", img: "https://images.unsplash.com/photo-1523371054106-bbf80586c38c?q=80&w=400&auto=format&fit=crop" }
    ],
    cafes: [
      { title: "Espresso Italiano Single", price: "$4", desc: "Grano de especialidad tostado localmente.", img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=400&auto=format&fit=crop" },
      { title: "Cappuccino Trufado", price: "$6", desc: "Espuma cremosa con destellos de cacao al 70%.", img: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=400&auto=format&fit=crop" },
      { title: "Caramel Macchiato Cold Brew", price: "$7", desc: "Extracción en frío durante 18 hrs con caramelo casero.", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=400&auto=format&fit=crop" }
    ],
    cocteles: [
      { title: "Mojito de Frutos Rojos Zero", price: "$9", desc: "Menta fresca, frutos del bosque, lima y soda.", img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=400&auto=format&fit=crop" },
      { title: "San Francisco Gold", price: "$9", desc: "Mezcla de jugos cítricos, granadina artesanal y tónica.", img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=400&auto=format&fit=crop" },
      { title: "Gin Zero Botanicals", price: "$10", desc: "Destilado botánico sin alcohol con tónica y enebro.", img: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?q=80&w=400&auto=format&fit=crop" }
    ]
  },

  postres: [
    { title: "Volcán de Chocolate 70%", price: "$12", desc: "Bizcocho tibio con centro líquido acompañado de helado de vainilla.", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=400&auto=format&fit=crop" },
    { title: "Cheesecake de Frutos Rojos", price: "$11", desc: "Estilo New York cremosa con mermelada artesanal de moras.", img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=400&auto=format&fit=crop" },
    { title: "Tiramisú Tradicional", price: "$10", desc: "Biscuits impregnados en café espresso y queso Mascarpone italiano.", img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=400&auto=format&fit=crop" },
    { title: "Crème Brûlée de Vainilla Bourbon", price: "$11", desc: "Crema cocida con fina capa de azúcar caramelizada al momento.", img: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?q=80&w=400&auto=format&fit=crop" },
    { title: "Pie de Limón Merengado", price: "$9", desc: "Masa sablé crocante, crema ácida de limón y merengue suizo tostado.", img: "https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=400&auto=format&fit=crop" },
    { title: "Mousse de Pistacho & Avellana", price: "$12", desc: "Textura sedosa con croquant de praliné de frutos secos.", img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=400&auto=format&fit=crop" }
  ]
};

/* ==========================================================================
   LÓGICA Y RENDERIZADO DEL SISTEMA
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initMenu();
  initScrollAnimations();
  initBookingForm();
});

// 1. Menú Responsive & Sticky Navbar
function initNavigation() {
  const header = document.getElementById('header');
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navClose = document.getElementById('nav-close');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky navbar al hacer scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Toggle menú móvil
  if (navToggle) {
    navToggle.addEventListener('click', () => navMenu.classList.add('show'));
  }
  if (navClose) {
    navClose.addEventListener('click', () => navMenu.classList.remove('show'));
  }

  // Cerrar menú al hacer click en un enlace
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('show');
    });
  });
}

// 2. Generación dinámica de la Carta
function initMenu() {
  // Render de Secciones Simples (Entradas y Postres)
  renderGrid('grid-entradas', menuData.entradas);
  renderGrid('grid-postres', menuData.postres);

  // Render inicial de Subcategorías (Principales y Bebidas)
  renderGrid('grid-principales', menuData.principales.carnes);
  renderGrid('grid-bebidas', menuData.bebidas.refrescos);

  // Event Listeners para Pestañas Principales
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetCategory = btn.getAttribute('data-target');
      document.querySelectorAll('.menu-category').forEach(cat => cat.classList.remove('active'));
      document.querySelector(targetCategory).classList.add('active');
    });
  });

  // Event Listeners para Subcategorías
  setupSubtabs('#principales', menuData.principales, 'grid-principales');
  setupSubtabs('#bebidas', menuData.bebidas, 'grid-bebidas');
}

function setupSubtabs(parentSelector, dataObject, gridId) {
  const parent = document.querySelector(parentSelector);
  const subBtns = parent.querySelectorAll('.subtab-btn');

  subBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      subBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const subKey = btn.getAttribute('data-sub');
      renderGrid(gridId, dataObject[subKey]);
    });
  });
}

// Generador de HTML para los items de la carta
function renderGrid(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container || !items) return;

  const phoneWhatsApp = "5215587654321"; // Número configurable

  container.innerHTML = items.map(item => {
    const textWA = encodeURIComponent(`Hola, quisiera ordenar el plato: *${item.title}* (${item.price})`);
    return `
      <div class="dish-card">
        <div class="dish-img">
          <img src="${item.img}" alt="${item.title}" loading="lazy">
        </div>
        <div class="dish-info">
          <div class="dish-header">
            <h3 class="dish-title">${item.title}</h3>
            <span class="dish-price">${item.price}</span>
          </div>
          <p class="dish-desc">${item.desc}</p>
          <a href="https://wa.me/${phoneWhatsApp}?text=${textWA}" target="_blank" class="btn btn-whatsapp btn-sm">
            <i class="fa-brands fa-whatsapp"></i> Ordenar
          </a>
        </div>
      </div>
    `;
  }).join('');
}

// 3. Animaciones al hacer Scroll (IntersectionObserver)
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right').forEach(el => {
    observer.observe(el);
  });
}

// 4. Lógica de Reservas por Formulario (Redirección a WhatsApp)
function initBookingForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;
    const message = document.getElementById('message').value;

    const phoneWhatsApp = "5215587654321"; // Número del restaurante
    
    let msgWA = `*NUEVA RESERVA DE MESA*\n\n`;
    msgWA += `*Nombre:* ${name}\n`;
    msgWA += `*Fecha:* ${date}\n`;
    msgWA += `*Hora:* ${time}\n`;
    msgWA += `*Comensales:* ${guests} persona(s)\n`;
    if (message) msgWA += `*Notas:* ${message}\n`;

    // Redirige directamente al chat de WhatsApp con los datos formateados
    window.open(`https://wa.me/${phoneWhatsApp}?text=${encodeURIComponent(msgWA)}`, '_blank');
  });
}