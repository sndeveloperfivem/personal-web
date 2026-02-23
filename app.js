// ─── NAVIGATION ───────────────────────────────────────────
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav a');

function showPage(id) {
  pages.forEach(p => p.classList.toggle('active', p.id === id));
  navLinks.forEach(a => a.classList.toggle('active', a.dataset.page === id));
  window.scrollTo(0, 0);
}

navLinks.forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const page = a.dataset.page;
    if (page === 'tienda') loadProducts();
    if (page === 'conocenos') loadTeam();
    if (page === 'reglas') renderRulesPage();
    showPage(page);
  });
});

// ─── DEFAULT DATA ──────────────────────────────────────────
const DEFAULT_PRODUCTS = [
  { id: "1", name: "VIP Starter", description: "Acceso a zonas exclusivas, skin especial y 5000 GTA$ de inicio.", price: 4.99, image: "https://placehold.co/400x220/1a2a4a/00aaff?text=VIP+Starter", badge: "Popular", category: "VIP" },
  { id: "2", name: "VIP Gold", description: "Todo lo del VIP Starter más garage privado, vehículo exclusivo y prioridad en whitelist.", price: 9.99, image: "https://placehold.co/400x220/1a2a4a/ffd700?text=VIP+Gold", badge: "Recomendado", category: "VIP" },
  { id: "3", name: "Pack Dinero x50k", description: "50,000 GTA$ directamente a tu cuenta bancaria dentro del servidor.", price: 2.99, image: "https://placehold.co/400x220/1a2a4a/00ff88?text=50K+GTA%24", badge: "", category: "Dinero" },
  { id: "4", name: "Pack Dinero x150k", description: "150,000 GTA$ directamente a tu cuenta bancaria dentro del servidor.", price: 6.99, image: "https://placehold.co/400x220/1a2a4a/00ff88?text=150K+GTA%24", badge: "Oferta", category: "Dinero" },
  { id: "5", name: "Skin Exclusivo", description: "Skin personalizado único disponible solo para compradores. Diferénciate del resto.", price: 3.99, image: "https://placehold.co/400x220/1a2a4a/ff6644?text=Skin+Exclusivo", badge: "Limitado", category: "Cosmético" },
  { id: "6", name: "Casa Premium", description: "Propiedad privada en zona residencial de lujo con garage para 3 vehículos.", price: 12.99, image: "https://placehold.co/400x220/1a2a4a/aa44ff?text=Casa+Premium", badge: "", category: "Propiedades" }
];

const DEFAULT_ACCOUNTS = [
  { email: "anlmiangolarra@gmail.com", password: "sn0406", role: "admin" },
  { email: "staff@broken.cl", password: "staff123", role: "admin" }
];

// ─── DEFAULT TEAM DATA ─────────────────────────────────────
const DEFAULT_TEAM = [
  ];

// Tags predefinidos para el selector
const PREDEFINED_TAGS = [
  "Socio Fundador",
  "Director Staff",
  "Developer",
  "Moderador",
  "Community Manager",
  "Game Master",
  "Staff",
  "Eventos",
  "Finanzas",
  "Systems",
  "QA",
  "Soporte",
  "Diseñador"
];

// ─── TEAM STORAGE ──────────────────────────────────────────
function getTeam() {
  const s = sessionStorage.getItem('gta_team');
  return s ? JSON.parse(s) : DEFAULT_TEAM;
}
function saveTeam(t) { sessionStorage.setItem('gta_team', JSON.stringify(t)); }

// ─── TEAM PAGE RENDERER ────────────────────────────────────
function loadTeam() {
  const team = getTeam();
  document.getElementById('teamGrid').innerHTML = team.map(m => `
    <div class="team-card">
      <div class="team-avatar">
        ${m.image 
          ? `<img src="${m.image}" alt="${m.name}" onerror="this.parentElement.innerHTML='${m.initials || m.name.substring(0,2).toUpperCase()}'">` 
          : (m.initials || m.name.substring(0,2).toUpperCase())}
      </div>
      <h3>${m.name}</h3>
      <div class="handle">${m.handle}</div>
      <div class="bio">${m.bio}</div>
      <div class="tags">${m.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    </div>
  `).join('');
}

// Elimina esta segunda función duplicada que causa el problema:
// function loadTeam() {
//   document.getElementById('teamGrid').innerHTML = DEFAULT_TEAM.map...
// }

// ─── ADMIN: TEAM ───────────────────────────────────────────
let selectedTags = [];

function renderAdminTeam() {
  const team = getTeam();
  document.getElementById('adminTeamTbody').innerHTML = team.map(m => `
    <tr>
      <td>
        ${m.image 
          ? `<img src="${m.image}" alt="${m.name}" class="team-thumb" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="team-initials" style="display:none">${m.initials || m.name.substring(0,2).toUpperCase()}</div>`
          : `<div class="team-initials">${m.initials || m.name.substring(0,2).toUpperCase()}</div>`}
      </td>
      <td style="color:var(--text);font-weight:600">${m.name}</td>
      <td style="color:var(--text-muted)">${m.handle}</td>
      <td>
        <div class="team-tags-preview">
          ${m.tags.slice(0,3).map(t => `<span class="tag">${t}</span>`).join('')}
          ${m.tags.length > 3 ? `<span style="color:var(--text-muted);font-size:11px">+${m.tags.length - 3}</span>` : ''}
        </div>
      </td>
      <td>
        <div class="admin-actions">
          <button class="btn-edit" onclick="editTeamMember('${m.id}')">Editar</button>
          <button class="btn-del" onclick="deleteTeamMember('${m.id}')">Eliminar</button>
        </div>
      </td>
    </tr>
  `).join('');
}

// ─── TEAM MODAL ────────────────────────────────────────────
const teamModal = document.getElementById('teamModal');

document.getElementById('addTeamBtn').addEventListener('click', () => openTeamModal());
document.getElementById('closeTeamModal').addEventListener('click', () => teamModal.classList.remove('open'));
teamModal.addEventListener('click', e => { if (e.target === teamModal) teamModal.classList.remove('open'); });

function openTeamModal(id = null) {
  const m = id ? getTeam().find(x => x.id === id) : null;
  document.getElementById('teamModalTitle').textContent = m ? 'Editar Miembro' : 'Nuevo Miembro';
  document.getElementById('editTeamId').value = m?.id ?? '';
  document.getElementById('editTeamName').value = m?.name ?? '';
  document.getElementById('editTeamHandle').value = m?.handle ?? '';
  document.getElementById('editTeamImage').value = m?.image ?? '';
  document.getElementById('editTeamInitials').value = m?.initials ?? '';
  document.getElementById('editTeamBio').value = m?.bio ?? '';
  
  // Inicializar tags seleccionados
  selectedTags = m?.tags ? [...m.tags] : [];
  renderTagSelector();
  renderSelectedTags();
  
  teamModal.classList.add('open');
}

function renderTagSelector() {
  const container = document.getElementById('tagsSelector');
  container.innerHTML = PREDEFINED_TAGS.map(tag => `
    <button type="button" class="tag-option${selectedTags.includes(tag) ? ' selected' : ''}" data-tag="${tag}">
      ${tag}
    </button>
  `).join('');
  
  // Event listeners para tags predefinidos
  container.querySelectorAll('.tag-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const tag = btn.dataset.tag;
      if (selectedTags.includes(tag)) {
        selectedTags = selectedTags.filter(t => t !== tag);
      } else {
        selectedTags.push(tag);
      }
      renderTagSelector();
      renderSelectedTags();
    });
  });
}

function renderSelectedTags() {
  const container = document.getElementById('selectedTags');
  if (selectedTags.length === 0) {
    container.innerHTML = '<span style="color:var(--text-muted);font-size:12px">Ningún rol seleccionado</span>';
    return;
  }
  container.innerHTML = selectedTags.map(tag => `
    <span class="selected-tag">
      ${tag}
      <button type="button" onclick="removeTag('${tag}')">&times;</button>
    </span>
  `).join('');
}

window.removeTag = (tag) => {
  selectedTags = selectedTags.filter(t => t !== tag);
  renderTagSelector();
  renderSelectedTags();
};

// Añadir tag personalizado
document.getElementById('addCustomTagBtn').addEventListener('click', () => {
  const input = document.getElementById('customTagInput');
  const tag = input.value.trim();
  if (tag && !selectedTags.includes(tag)) {
    selectedTags.push(tag);
    renderTagSelector();
    renderSelectedTags();
    input.value = '';
  }
});

document.getElementById('customTagInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    document.getElementById('addCustomTagBtn').click();
  }
});

window.editTeamMember = id => openTeamModal(id);

window.deleteTeamMember = id => {
  if (!confirm('¿Eliminar este miembro del equipo?')) return;
  saveTeam(getTeam().filter(m => m.id !== id));
  renderAdminTeam();
  showSuccess('adminTeamSuccess', 'Miembro eliminado.');
};

document.getElementById('teamForm').addEventListener('submit', e => {
  e.preventDefault();
  const id = document.getElementById('editTeamId').value;
  const team = getTeam();
  const name = document.getElementById('editTeamName').value.trim();
  const updated = {
    id: id || 't' + Date.now(),
    name,
    handle: document.getElementById('editTeamHandle').value.trim() || '@' + name.toLowerCase().replace(/\s/g, '_'),
    image: document.getElementById('editTeamImage').value.trim(),
    initials: document.getElementById('editTeamInitials').value.trim().toUpperCase() || name.substring(0,2).toUpperCase(),
    bio: document.getElementById('editTeamBio').value.trim(),
    tags: [...selectedTags]
  };
  
  if (id) {
    const idx = team.findIndex(m => m.id === id);
    team[idx] = updated;
  } else {
    team.push(updated);
  }
  
  saveTeam(team);
  teamModal.classList.remove('open');
  renderAdminTeam();
  showSuccess('adminTeamSuccess', id ? 'Miembro actualizado.' : 'Miembro agregado.');
});



// Default rules sections (editable via admin)
const DEFAULT_RULES = [
  {
    id: "rules-general",
    title: "Normativa General",
    intro: "La Administración del servidor siempre velará por la calidad del roleplay y el óptimo desarrollo del personaje de cada uno de los usuarios. La normativa está sujeta a la interpretación del Staff.",
    rules: [
      { id: "r1", title: "Cortesía Común", content: "Se espera que todos los jugadores mantengan una actitud respetuosa con el resto de usuarios. Cualquier forma de discriminación OOC está prohibida y puede resultar en una expulsión permanente de la comunidad." },
      { id: "r2", title: "Roleplay Obligatorio", content: "El servidor es exclusivamente de roleplay. En todo momento debes mantener tu personaje activo. Salir del personaje sin causa justificada (OOC) puede acarrear sanciones." },
      { id: "r3", title: "Metagaming", content: "Se entiende como metagaming el uso de información externa al juego para beneficiarse dentro del roleplay. Está estrictamente prohibido." },
      { id: "r4", title: "Powergaming", content: "El powergaming consiste en forzar acciones sobre otros jugadores sin darles la oportunidad de reaccionar, o realizar acciones imposibles para un ser humano real." },
      { id: "r5", title: "VDM / RDM", content: "El VDM (Vehicle Death Match) y el RDM (Random Death Match) están terminantemente prohibidos. Atacar a otros jugadores sin un motivo válido conlleva sanción inmediata." },
      { id: "r6", title: "New Life Rule (NLR)", content: "Al morir, tu personaje olvida los 30 minutos anteriores a su muerte. No puedes volver a la zona donde moriste ni recordar quién te mató." },
      { id: "r7", title: "Bugs y Exploits", content: "Explotar errores del servidor para obtener ventajas está prohibido. Si encuentras un bug debes reportarlo al staff inmediatamente." }
    ]
  },
  {
    id: "rules-delictual",
    title: "Normativa Delictual",
    intro: "Normas específicas para actividades criminales dentro del servidor. El roleplay delictual está permitido con condiciones.",
    rules: [
      { id: "d1", title: "Robos y Atracos", content: "Para realizar robos a civiles o negocios se requiere un motivo de roleplay válido. No se puede atacar a personas que acaban de conectarse al servidor." },
      { id: "d2", title: "Secuestros", content: "Los secuestros requieren un motivo de roleplay sólido. La víctima debe tener oportunidad de reaccionar. Tiempo máximo de retención: 45 minutos IC." },
      { id: "d3", title: "Zonas de Seguridad", content: "Las zonas marcadas como seguras (hospitales, spawn inicial) están completamente protegidas. No se permite ninguna actividad delictual en ellas." },
      { id: "d4", title: "Ratio Policial", content: "Para grandes operaciones criminales se requiere que haya al menos 3 policías activos en el servidor." }
    ]
  },
  {
    id: "rules-negocios",
    title: "Normativa Negocios",
    intro: "Regulación del sistema económico y emprendimientos dentro del servidor.",
    rules: [
      { id: "n1", title: "Apertura de Negocios", content: "Para abrir un negocio oficial debes solicitarlo al equipo de administración vía Discord. Se revisará el concepto, viabilidad y coherencia con el lore del servidor." },
      { id: "n2", title: "Precios", content: "Los negocios deben mantener precios coherentes con la economía del servidor. El staff puede intervenir si se detectan precios abusivos." },
      { id: "n3", title: "Competencia", content: "La competencia entre negocios debe mantenerse dentro del roleplay. No está permitido sabotear negocios de otros jugadores fuera de contexto." }
    ]
  },
  {
    id: "rules-facciones",
    title: "Normativa Facciones",
    intro: "Reglas para la creación y operación de facciones organizadas dentro del servidor.",
    rules: [
      { id: "f1", title: "Creación de Facciones", content: "Para crear una facción organizada se requiere un mínimo de 5 miembros activos, un lore escrito y aprobación del staff." },
      { id: "f2", title: "Guerras de Facciones", content: "Los conflictos entre facciones deben ser aprobados por el staff. Se deben notificar con antelación." },
      { id: "f3", title: "Límite de Miembros", content: "Cada facción puede tener un máximo de 25 miembros activos. Para superar este límite se debe solicitar una excepción." }
    ]
  },
  {
    id: "rules-privacidad",
    title: "Política de Privacidad",
    intro: "Información sobre cómo Broken Net gestiona los datos de sus usuarios.",
    rules: [
      { id: "p1", title: "Datos Recopilados", content: "Broken Net recopila datos mínimos necesarios para el funcionamiento del servidor: identificador de Steam/FiveM, nombre de usuario y registros de actividad básica." },
      { id: "p2", title: "Uso de Datos", content: "Los datos recopilados se utilizan únicamente para gestión del servidor, moderación y estadísticas internas. No se comparten con terceros." },
      { id: "p3", title: "Derecho al Olvido", content: "Cualquier usuario puede solicitar la eliminación de sus datos enviando una solicitud a Broken Net" }
    ]
  }
];

// ─── TEAM STORAGE ──────────────────────────────────────────
function getTeam() {
  const s = localStorage.getItem('gta_team');
  return s ? JSON.parse(s) : DEFAULT_TEAM;
}
function saveTeam(t) { localStorage.setItem('gta_team', JSON.stringify(t)); }


// ─── STORAGE ───────────────────────────────────────────────
function getProducts() {
  const s = sessionStorage.getItem('gta_products');
  return s ? JSON.parse(s) : DEFAULT_PRODUCTS;
}
function saveProducts(p) { sessionStorage.setItem('gta_products', JSON.stringify(p)); }

function getAccounts() {
  const s = sessionStorage.getItem('gta_accounts');
  return s ? JSON.parse(s) : DEFAULT_ACCOUNTS;
}
function saveAccounts(a) { sessionStorage.setItem('gta_accounts', JSON.stringify(a)); }

function getRules() {
  const s = sessionStorage.getItem('gta_rules');
  return s ? JSON.parse(s) : DEFAULT_RULES;
}
function saveRules(r) { sessionStorage.setItem('gta_rules', JSON.stringify(r)); }

// ─── RULES PAGE RENDERER ───────────────────────────────────
function renderRulesPage() {
  const rules = getRules();

  // Rebuild sidebar
  const sidebar = document.getElementById('rulesSidebar');
  sidebar.innerHTML = '<h4>SECCIONES</h4>' +
    rules.map((s, i) =>
      `<button class="rules-nav-item${i === 0 ? ' active' : ''}" data-section="${s.id}">${s.title}</button>`
    ).join('');

  // Rebuild content panels
  const content = document.getElementById('rulesContent');
  content.innerHTML = rules.map((s, i) => `
    <div id="${s.id}" class="rules-section${i === 0 ? ' active' : ''}">
      <h2>${s.title}</h2>
      <p class="rules-intro">${s.intro}</p>
      ${s.rules.map((r, ri) => `
        <div class="rule-item">
          <h4><span class="rule-num">${ri + 1}</span> ${r.title}</h4>
          <p>${r.content}</p>
        </div>
      `).join('')}
    </div>
  `).join('');

  // Re-attach sidebar click events
  sidebar.querySelectorAll('.rules-nav-item').forEach(item => {
    item.addEventListener('click', () => {
      sidebar.querySelectorAll('.rules-nav-item').forEach(i => i.classList.remove('active'));
      content.querySelectorAll('.rules-section').forEach(s => s.classList.remove('active'));
      item.classList.add('active');
      document.getElementById(item.dataset.section).classList.add('active');
    });
  });
}

// ─── PRODUCTS SHOP ─────────────────────────────────────────
let activeFilter = 'Todos';

function loadProducts() {
  renderProducts(getProducts(), activeFilter);
}

function renderProducts(products, filter) {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'Todos' ? products : products.filter(p => p.category === filter);
  if (!filtered.length) {
    grid.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:40px">No hay productos en esta categoría.</p>';
    return;
  }
  grid.innerHTML = filtered.map(p => {
    const bc = p.badge === 'Recomendado' ? 'gold' : p.badge === 'Oferta' ? 'red' : p.badge === 'Limitado' ? 'green' : '';
    return `
    <div class="product-card" data-id="${p.id}">
      ${p.badge ? `<span class="product-badge ${bc}">${p.badge}</span>` : ''}
      <div class="product-img"><img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'"></div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="product-footer">
          <div class="product-price"><small>€</small>${parseFloat(p.price).toFixed(2)}</div>
          <button class="btn-buy">Comprar</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderProducts(getProducts(), activeFilter);
  });
});

// ─── TEAM ──────────────────────────────────────────────────


// ─── LOGIN ─────────────────────────────────────────────────
const loginModal = document.getElementById('loginModal');
const loginError = document.getElementById('loginError');

document.getElementById('openLoginBtn').addEventListener('click', () => {
  loginModal.classList.add('open');
  loginError.textContent = '';
});
document.getElementById('closeLoginBtn').addEventListener('click', () => loginModal.classList.remove('open'));
loginModal.addEventListener('click', e => { if (e.target === loginModal) loginModal.classList.remove('open'); });

document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  const found = getAccounts().find(a => a.email === email && a.password === pass);
  if (found) {
    loginModal.classList.remove('open');
    openAdmin(email);
  } else {
    loginError.textContent = 'Correo o contraseña incorrectos.';
  }
});

// ─── ADMIN PANEL ───────────────────────────────────────────
let currentUser = null;

function openAdmin(email) {
  currentUser = email;
  document.getElementById('adminOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  showAdminSection('products');
}

function closeAdmin() {
  document.getElementById('adminOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('adminLogout').addEventListener('click', closeAdmin);

document.querySelectorAll('.admin-nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.admin-nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    showAdminSection(item.dataset.section);
  });
});

function showAdminSection(id) {
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  document.getElementById('admin-' + id).classList.add('active');
  if (id === 'products') renderAdminProducts();
  if (id === 'accounts') renderAdminAccounts();
  if (id === 'rules') renderAdminRules();
  if (id === 'team') renderAdminTeam();
}

// ─── ADMIN: PRODUCTS ───────────────────────────────────────
function renderAdminProducts() {
  const products = getProducts();
  document.getElementById('adminProductsTbody').innerHTML = products.map(p => `
    <tr>
      <td><img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'"></td>
      <td style="color:var(--text);font-weight:600">${p.name}</td>
      <td>${p.category}</td>
      <td>€${parseFloat(p.price).toFixed(2)}</td>
      <td>${p.badge || '—'}</td>
      <td>
        <div class="admin-actions">
          <button class="btn-edit" onclick="editProduct('${p.id}')">Editar</button>
          <button class="btn-del" onclick="deleteProduct('${p.id}')">Eliminar</button>
        </div>
      </td>
    </tr>
  `).join('');
}

const productModal = document.getElementById('productModal');
document.getElementById('addProductBtn').addEventListener('click', () => openProductModal());
document.getElementById('closeProductModal').addEventListener('click', () => productModal.classList.remove('open'));
productModal.addEventListener('click', e => { if (e.target === productModal) productModal.classList.remove('open'); });

function openProductModal(id = null) {
  const p = id ? getProducts().find(x => x.id === id) : null;
  document.getElementById('productModalTitle').textContent = p ? 'Editar Producto' : 'Nuevo Producto';
  document.getElementById('editProductId').value = p?.id ?? '';
  document.getElementById('editProductName').value = p?.name ?? '';
  document.getElementById('editProductCategory').value = p?.category ?? 'VIP';
  document.getElementById('editProductPrice').value = p?.price ?? '';
  document.getElementById('editProductBadge').value = p?.badge ?? '';
  document.getElementById('editProductImage').value = p?.image ?? '';
  document.getElementById('editProductDesc').value = p?.description ?? '';
  productModal.classList.add('open');
}
window.editProduct = id => openProductModal(id);
window.deleteProduct = id => {
  if (!confirm('¿Eliminar este producto?')) return;
  saveProducts(getProducts().filter(p => p.id !== id));
  renderAdminProducts();
  showSuccess('adminProductSuccess', 'Producto eliminado.');
};

document.getElementById('productForm').addEventListener('submit', e => {
  e.preventDefault();
  const id = document.getElementById('editProductId').value;
  const products = getProducts();
  const name = document.getElementById('editProductName').value.trim();
  const updated = {
    id: id || Date.now().toString(),
    name,
    category: document.getElementById('editProductCategory').value,
    price: parseFloat(document.getElementById('editProductPrice').value),
    badge: document.getElementById('editProductBadge').value.trim(),
    image: document.getElementById('editProductImage').value.trim() || `https://placehold.co/400x220/0a1a30/00aaff?text=${encodeURIComponent(name)}`,
    description: document.getElementById('editProductDesc').value.trim()
  };
  if (id) {
    const idx = products.findIndex(p => p.id === id);
    products[idx] = updated;
  } else {
    products.push(updated);
  }
  saveProducts(products);
  productModal.classList.remove('open');
  renderAdminProducts();
  showSuccess('adminProductSuccess', id ? 'Producto actualizado.' : 'Producto agregado.');
});

// ─── ADMIN: ACCOUNTS ───────────────────────────────────────
function renderAdminAccounts() {
  const accounts = getAccounts();
  document.getElementById('adminAccountsList').innerHTML = accounts.map((a, i) => `
    <div class="account-item">
      <div>
        <div class="email">${a.email}</div>
        <div class="role">${a.role}${a.email === currentUser ? ' (tú)' : ''}</div>
      </div>
      ${a.email !== currentUser
        ? `<button class="btn-del" onclick="deleteAccount(${i})">Eliminar</button>`
        : '<span style="color:var(--text-muted);font-size:12px">—</span>'}
    </div>
  `).join('');
}

document.getElementById('addAccountBtn').addEventListener('click', () => {
  document.getElementById('accountModal').classList.add('open');
  document.getElementById('newAccountError').textContent = '';
  document.getElementById('accountForm').reset();
});
document.getElementById('closeAccountModal').addEventListener('click', () => document.getElementById('accountModal').classList.remove('open'));
document.getElementById('accountModal').addEventListener('click', e => { if (e.target === document.getElementById('accountModal')) document.getElementById('accountModal').classList.remove('open'); });

document.getElementById('accountForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('newAccountEmail').value.trim();
  const pass = document.getElementById('newAccountPass').value;
  const accounts = getAccounts();
  if (accounts.find(a => a.email === email)) {
    document.getElementById('newAccountError').textContent = 'Ya existe una cuenta con ese correo.';
    return;
  }
  accounts.push({ email, password: pass, role: 'admin' });
  saveAccounts(accounts);
  document.getElementById('accountModal').classList.remove('open');
  renderAdminAccounts();
  showSuccess('adminAccountSuccess', 'Cuenta creada.');
});
window.deleteAccount = idx => {
  if (!confirm('¿Eliminar esta cuenta?')) return;
  const accounts = getAccounts();
  accounts.splice(idx, 1);
  saveAccounts(accounts);
  renderAdminAccounts();
  showSuccess('adminAccountSuccess', 'Cuenta eliminada.');
};

// ─── ADMIN: RULES ──────────────────────────────────────────
function renderAdminRules() {
  const rules = getRules();
  const container = document.getElementById('adminRulesSections');
  container.innerHTML = rules.map((section, si) => `
    <div class="rules-admin-section" data-sid="${section.id}">
      <div class="rules-admin-header" onclick="toggleRulesSection('${section.id}')">
        <div class="rules-admin-header-left">
          <h3>${section.title}</h3>
          <span style="color:var(--text-muted);font-size:13px">${section.rules.length} reglas</span>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button class="btn-edit" onclick="event.stopPropagation();editRulesSection(${si})" style="font-size:11px;padding:4px 10px">Editar sección</button>
          <button class="btn-del" onclick="event.stopPropagation();deleteRulesSection(${si})" style="font-size:11px;padding:4px 10px">Eliminar</button>
          <span class="rules-admin-chevron" id="chev-${section.id}"><i class="fa-solid fa-chevron-down"></i></span>
        </div>
      </div>
      <div class="rules-admin-body" id="body-${section.id}">
        <div style="margin-top:14px">
          <button class="btn-add" style="font-size:12px;padding:8px 16px" onclick="openRuleModal(${si})">+ Nueva regla</button>
        </div>
        ${section.rules.map((r, ri) => `
          <div class="rule-admin-item">
            <div class="rule-admin-info">
              <strong>${ri + 1}. ${r.title}</strong>
              <p>${r.content}</p>
            </div>
            <div class="rule-admin-actions">
              <button class="btn-edit" onclick="editRule(${si},${ri})">Editar</button>
              <button class="btn-del" onclick="deleteRule(${si},${ri})"><i class="fa-solid fa-xmark"></i></button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

window.toggleRulesSection = (id) => {
  const body = document.getElementById('body-' + id);
  const chev = document.getElementById('chev-' + id);
  body.classList.toggle('open');
  chev.classList.toggle('open');
};

window.deleteRulesSection = (si) => {
  if (!confirm('¿Eliminar esta sección completa?')) return;
  const rules = getRules();
  rules.splice(si, 1);
  saveRules(rules);
  renderAdminRules();
  showSuccess('adminRulesSuccess', 'Sección eliminada.');
};

// ── Section modal ──
const sectionModal = document.getElementById('sectionModal');

document.getElementById('addSectionBtn').addEventListener('click', () => {
  document.getElementById('sectionModalTitle').textContent = 'Nueva Sección';
  document.getElementById('editSectionIdx').value = '';
  document.getElementById('sectionForm').reset();
  sectionModal.classList.add('open');
});
document.getElementById('closeSectionModal').addEventListener('click', () => sectionModal.classList.remove('open'));
sectionModal.addEventListener('click', e => { if (e.target === sectionModal) sectionModal.classList.remove('open'); });

window.editRulesSection = (si) => {
  const s = getRules()[si];
  document.getElementById('sectionModalTitle').textContent = 'Editar Sección';
  document.getElementById('editSectionIdx').value = si;
  document.getElementById('editSectionTitle').value = s.title;
  document.getElementById('editSectionIntro').value = s.intro;
  sectionModal.classList.add('open');
};

document.getElementById('sectionForm').addEventListener('submit', e => {
  e.preventDefault();
  const idx = document.getElementById('editSectionIdx').value;
  const title = document.getElementById('editSectionTitle').value.trim();
  const intro = document.getElementById('editSectionIntro').value.trim();
  const rules = getRules();

  if (idx !== '') {
    rules[parseInt(idx)].title = title;
    rules[parseInt(idx)].intro = intro;
  } else {
    rules.push({
      id: 'section-' + Date.now(),
      title,
      intro,
      rules: []
    });
  }

  saveRules(rules);
  sectionModal.classList.remove('open');
  renderAdminRules();
  showSuccess('adminRulesSuccess', idx !== '' ? 'Sección actualizada.' : 'Sección creada.');
});

// ── Rule modal ──
const ruleModal = document.getElementById('ruleModal');
let _currentSectionIdx = 0;
let _currentRuleIdx = null;

window.openRuleModal = (si) => {
  _currentSectionIdx = si;
  _currentRuleIdx = null;
  document.getElementById('ruleModalTitle').textContent = 'Nueva Regla';
  document.getElementById('ruleForm').reset();
  ruleModal.classList.add('open');
};

window.editRule = (si, ri) => {
  _currentSectionIdx = si;
  _currentRuleIdx = ri;
  const r = getRules()[si].rules[ri];
  document.getElementById('ruleModalTitle').textContent = 'Editar Regla';
  document.getElementById('editRuleTitle').value = r.title;
  document.getElementById('editRuleContent').value = r.content;
  ruleModal.classList.add('open');
};

window.deleteRule = (si, ri) => {
  if (!confirm('¿Eliminar esta regla?')) return;
  const rules = getRules();
  rules[si].rules.splice(ri, 1);
  saveRules(rules);
  renderAdminRules();
  showSuccess('adminRulesSuccess', 'Regla eliminada.');
};

document.getElementById('closeRuleModal').addEventListener('click', () => ruleModal.classList.remove('open'));
ruleModal.addEventListener('click', e => { if (e.target === ruleModal) ruleModal.classList.remove('open'); });

document.getElementById('ruleForm').addEventListener('submit', e => {
  e.preventDefault();
  const title = document.getElementById('editRuleTitle').value.trim();
  const content = document.getElementById('editRuleContent').value.trim();
  const rules = getRules();

  if (_currentRuleIdx !== null) {
    rules[_currentSectionIdx].rules[_currentRuleIdx] = {
      id: rules[_currentSectionIdx].rules[_currentRuleIdx].id,
      title, content
    };
  } else {
    rules[_currentSectionIdx].rules.push({ id: 'rule-' + Date.now(), title, content });
  }

  saveRules(rules);
  ruleModal.classList.remove('open');
  renderAdminRules();
  showSuccess('adminRulesSuccess', _currentRuleIdx !== null ? 'Regla actualizada.' : 'Regla agregada.');
});

// ─── HELPERS ───────────────────────────────────────────────
function showSuccess(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.style.display = 'block';
  setTimeout(() => el.style.display = 'none', 3000);
}

// ─── INIT ──────────────────────────────────────────────────
showPage('inicio');
loadTeam();
loadProducts();
renderRulesPage();

// ─── FIVEM SERVER STATUS ─────────────────────────────────────
const SERVER_ID = '89zqr5'; // Ejemplo: '5y2dnk' o 'p9ankn'

async function updateServerStatus() {
  const dot = document.getElementById('status-dot');
  const text = document.getElementById('status-text');
  const count = document.getElementById('players-count');

  // Usamos un proxy (corsproxy) para evitar errores de conexión desde el navegador
  const apiUrl = `https://corsproxy.io/?https://servers-frontend.fivem.net/api/servers/single/${SERVER_ID}`;

  try {
    const response = await fetch(apiUrl);
    
    if (!response.ok) throw new Error('No se pudo conectar');
    
    const data = await response.json();

    // Extraemos datos
    const players = data.Data.clients;
    const maxPlayers = data.Data.sv_maxclients;

    // Actualizamos el contador
    count.textContent = `${players} / ${maxPlayers}`;
    count.style.color = 'var(--text)'; // Lo hacemos más visible

    // Actualizamos estado a ONLINE
    dot.classList.remove('offline');
    dot.classList.add('online');
    
    text.classList.remove('offline');
    text.classList.add('online');
    text.textContent = 'ONLINE';

  } catch (error) {
    console.log('Servidor offline o error al obtener datos');
    
    // Si hay error, nos aseguramos de que se vea OFFLINE
    dot.classList.remove('online');
    dot.classList.add('offline');
    
    text.classList.remove('online');
    text.classList.add('offline');
    text.textContent = 'OFFLINE';
    
    count.textContent = '-- / --';
    count.style.color = 'var(--text-muted)';
  }
}

// Ejecutar al cargar la página
updateServerStatus();

// Actualizar cada 30 segundos automáticamente
setInterval(updateServerStatus, 30000);

// ─── RULES SEARCH FUNCTIONALITY ───────────────────────────
const searchInput = document.getElementById('rulesSearchInput');
const rulesContent = document.getElementById('rulesContent');

if (searchInput) {
  searchInput.addEventListener('input', function() {
    const term = this.value.toLowerCase().trim();
    const sections = rulesContent.querySelectorAll('.rules-section');

    if (term === "") {
      // Si borran el texto, volvemos al estado normal
      rulesContent.classList.remove('searching');
      sections.forEach(section => {
        section.style.display = '';
        section.querySelectorAll('.rule-item').forEach(item => item.classList.remove('hidden'));
      });
      return;
    }

    // Modo búsqueda: activamos clase y mostramos todo para filtrar
    rulesContent.classList.add('searching');
    
    sections.forEach(section => {
      let sectionHasMatch = false;
      
      section.querySelectorAll('.rule-item').forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(term)) {
          item.classList.remove('hidden');
          sectionHasMatch = true;
        } else {
          item.classList.add('hidden');
        }
      });
      
      // Si la sección tiene coincidencias, la mostramos; si no, la ocultamos
      section.style.display = sectionHasMatch ? '' : 'none';
    });
  });
}