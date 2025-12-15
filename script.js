// DADOS DO RESTAURANTE E CARDÁPIO
const restaurantPhone = "5511999999999"; 

const menuOptions = [
    { 
        name: "Big Bacon", 
        price: 28.00, 
        desc: "Dois hambúrgueres, bacon crocante e cheddar.",
        image: "https://s2.glbimg.com/P6Nn4Zk5g0yVdJ5nE8pD1i8qG4g=/e.glbimg.com/og/ed/f/original/2019/05/20/hamburguer-bacon.jpg"
    },
    { 
        name: "X-Salada", 
        price: 22.00, 
        desc: "Clássico com maionese da casa e alface.",
        image: "https://www.sabornamesa.com.br/media/k2/items/cache/b9ad772005653afce4d4bd466937ac53_XL.jpg"
    },
    { 
        name: "Coca-Cola", 
        price: 6.00, 
        desc: "Lata 350ml",
        image: "https://d3ef719875e5.web.app/img/coca.jpg" 
    }
];

let cart = [];
let currentProductIndex = null; // Guarda qual produto está sendo editado

// RENDERIZAÇÃO INICIAL
const menuContainer = document.getElementById("menu");

menuOptions.forEach((item, index) => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "item";
    
    const imgUrl = item.image ? item.image : "https://via.placeholder.com/80";

    itemDiv.innerHTML = `
        <img src="${imgUrl}" class="item-img">
        <div class="item-info">
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
            <div class="price">R$ ${item.price.toFixed(2)}</div>
        </div>
        <div class="add-btn" onclick="openModal(${index})">
            <i class="fas fa-plus"></i>
        </div>
    `;
    menuContainer.appendChild(itemDiv);
});

// --- FUNÇÕES DO MODAL ---

function openModal(index) {
    currentProductIndex = index;
    const product = menuOptions[index];

    // Preenche os dados no modal
    document.getElementById("modal-title").innerText = product.name;
    document.getElementById("modal-desc").innerText = product.desc;
    document.getElementById("modal-price").innerText = `R$ ${product.price.toFixed(2)}`;
    document.getElementById("modal-obs").value = ""; // Limpa observação anterior

    // Mostra o modal (display: flex para centralizar)
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
    currentProductIndex = null;
}

// Clica fora para fechar
window.onclick = function(event) {
    const modal = document.getElementById("modal");
    if (event.target == modal) {
        closeModal();
    }
}

// --- ADICIONAR AO CARRINHO COM OBSERVAÇÃO ---

function confirmAdd() {
    if (currentProductIndex === null) return;

    const product = menuOptions[currentProductIndex];
    const obs = document.getElementById("modal-obs").value;

    // Cria um objeto novo para o carrinho (para não alterar o menu original)
    const cartItem = {
        name: product.name,
        price: product.price,
        obs: obs
    };

    cart.push(cartItem);
    updateCartUI();
    closeModal();
}

// --- ATUALIZAÇÃO DA UI E WHATSAPP ---

function updateCartUI() {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("cart-total").innerText = `R$ ${total.toFixed(2)}`;
    
    if (cart.length > 0) {
        document.getElementById("cart-bar").style.display = "flex";
    } else {
        document.getElementById("cart-bar").style.display = "none";
    }
}

document.getElementById("cart-bar").style.display = "none";

function finalizeOrder() {
    if (cart.length === 0) return;

    const address = prompt("Digite seu endereço de entrega:");
    if (!address) return alert("Precisamos do endereço!");

    let message = `*NOVO PEDIDO ONLINE*\n\n`;
    
    cart.forEach(item => {
        message += `• ${item.name}`;
        // Se tiver observação, adiciona na mensagem
        if (item.obs) {
            message += `\n  _Obs: ${item.obs}_`;
        }
        message += `\n`;
    });

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    message += `\n*TOTAL: R$ ${total.toFixed(2)}*\n`;
    message += `📍 *Endereço:* ${address}`;
    message += `\n💳 *Pagamento:* A combinar`;

    const whatsappUrl = `https://wa.me/${restaurantPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
}
