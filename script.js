// --- DATOS ---
let vehicles = [
    { id: 1, brand: 'Toyota', model: 'Corolla', plate: 'ABC-123', price: 50, status: 'available', client: null },
    { id: 2, brand: 'Honda', model: 'Civic', plate: 'XYZ-789', price: 60, status: 'rented', client: 'Juan Pérez' }
];

let transactions = [
    { id: 1, desc: 'Alquiler Inicial', amount: 180, type: 'income' }
];

// --- NAVEGACIÓN ---
function showSection(id) {
    document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    
    document.getElementById(id).classList.add('active');
    document.getElementById('nav-' + id).classList.add('active');
    renderAll();
}

// --- GESTIÓN DE VEHÍCULOS ---
function addCar() {
    const brand = document.getElementById('car-brand').value;
    const model = document.getElementById('car-model').value;
    const plate = document.getElementById('car-plate').value;
    const price = document.getElementById('car-price').value;

    if(brand && model && plate && price) {
        vehicles.push({
            id: Date.now(),
            brand, model, plate,
            price: parseFloat(price),
            status: 'available',
            client: null
        });
        renderAll();
        // Limpiar campos
        document.querySelectorAll('.form-card input').forEach(i => i.value = '');
    }
}

function toggleCarStatus(id) {
    const car = vehicles.find(c => c.id === id);
    if (!car) return;

    if (car.status === 'available') {
        const client = prompt("Nombre del cliente:");
        const days = prompt("¿Cuántos días?", "1");
        if(client && days) {
            car.status = 'rented';
            car.client = client;
            const total = car.price * parseInt(days);
            transactions.push({
                id: Date.now(),
                desc: `Alquiler: ${car.brand} - ${client}`,
                amount: total,
                type: 'income'
            });
        }
    } else {
        if(confirm("¿Confirmar devolución?")) {
            car.status = 'available';
            car.client = null;
        }
    }
    renderAll();
}

// --- GESTIÓN DE FINANZAS ---
function addTransaction() {
    const desc = document.getElementById('trans-desc').value;
    const amount = document.getElementById('trans-amount').value;
    const type = document.getElementById('trans-type').value;

    if(desc && amount) {
        transactions.push({ id: Date.now(), desc, amount: parseFloat(amount), type });
        renderAll();
    }
}

// --- RENDERIZADO ---
function renderAll() {
    // 1. Dashboard Grid
    const grid = document.getElementById('cars-grid');
    grid.innerHTML = vehicles.map(car => `
        <div class="car-card">
            <span class="status-pill ${car.status}">${car.status === 'available' ? 'Disponible' : 'Ocupado'}</span>
            <h3>${car.brand} ${car.model}</h3>
            <p style="color: #64748b; font-size: 0.9rem;">${car.plate}</p>
            <p><strong>$${car.price}</strong> / día</p>
            ${car.client ? `<p style="font-size: 0.8rem; color: var(--primary)">👤 ${car.client}</p>` : ''}
            <button class="btn-main" style="width:100%; margin-top:10px; background: ${car.status === 'rented' ? 'var(--danger)' : 'var(--primary)'}" 
                    onclick="toggleCarStatus(${car.id})">
                ${car.status === 'available' ? 'Alquilar' : 'Finalizar'}
            </button>
        </div>
    `).join('');

    // 2. Inventario Tabla
    document.getElementById('inventory-table-body').innerHTML = vehicles.map(car => `
        <tr>
            <td>${car.brand} ${car.model}</td>
            <td>${car.plate}</td>
            <td>$${car.price}</td>
            <td>${car.status === 'available' ? '✅' : '❌'}</td>
        </tr>
    `).join('');

    // 3. Finanzas
    const balance = transactions.reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc - t.amount, 0);
    document.getElementById('stat-balance').textContent = `$${balance.toFixed(2)}`;
    document.getElementById('finance-list').innerHTML = transactions.map(t => `
        <tr>
            <td>${t.desc}</td>
            <td><span class="status-pill ${t.type === 'income' ? 'available' : 'rented'}">${t.type}</span></td>
            <td style="color: ${t.type === 'income' ? 'var(--success)' : 'var(--danger)'}">
                ${t.type === 'income' ? '+' : '-'}$${t.amount.toFixed(2)}
            </td>
        </tr>
    `).join('');

    // 4. Stats Generales
    document.getElementById('stat-total').textContent = vehicles.length;
    document.getElementById('stat-available').textContent = vehicles.filter(v => v.status === 'available').length;
}

// Inicialización
renderAll();