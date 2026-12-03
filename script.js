// TROQUE O NÚMERO ABAIXO PELO SEU WHATSAPP (com 55 + DDD + número)
const TELEFONE_LOJA = "5588999999999";

let carrinho = [];

function abrirCarrinho() {
    document.getElementById("cart-sidebar").classList.add("open");
    document.getElementById("cart-overlay").style.display = "block";
}

function fecharCarrinho() {
    document.getElementById("cart-sidebar").classList.remove("open");
    document.getElementById("cart-overlay").style.display = "none";
}

function mostrarAviso(texto) {
    const toast = document.getElementById("toast");
    toast.innerText = texto;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
}

function adicionarAoCarrinho(nome, preco) {
    const itemExistente = carrinho.find(item => item.nome === nome);
    if (itemExistente) {
        itemExistente.qtd += 1;
    } else {
        carrinho.push({ nome, preco, qtd: 1 });
    }
    atualizarCarrinho();
    mostrarAviso(`"${nome}" adicionado!`);
}

function alterarQuantidade(index, delta) {
    carrinho[index].qtd += delta;
    if (carrinho[index].qtd <= 0) {
        carrinho.splice(index, 1);
    }
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const container = document.getElementById("cart-items");
    const badge = document.getElementById("cart-count");
    const totalSpan = document.getElementById("cart-total");

    let totalItens = 0;
    let valorTotal = 0;

    if (carrinho.length === 0) {
        container.innerHTML = '<p class="empty-msg">Seu carrinho está vazio.</p>';
        badge.innerText = "0";
        totalSpan.innerText = "0,00";
        return;
    }

    container.innerHTML = "";
    carrinho.forEach((item, index) => {
        totalItens += item.qtd;
        valorTotal += item.preco * item.qtd;

        const precoFormatado = (item.preco * item.qtd).toFixed(2).replace('.', ',');

        container.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.nome}</h4>
                    <span>R$ ${precoFormatado}</span>
                </div>
                <div class="cart-controls">
                    <button class="qty-btn" onclick="alterarQuantidade(${index}, -1)">-</button>
                    <span>${item.qtd}</span>
                    <button class="qty-btn" onclick="alterarQuantidade(${index}, 1)">+</button>
                </div>
            </div>
        `;
    });

    badge.innerText = totalItens;
    totalSpan.innerText = valorTotal.toFixed(2).replace('.', ',');
}

function finalizarPedidoWhatsApp() {
    if (carrinho.length === 0) {
        alert("Adicione pelo menos um produto ao carrinho antes de finalizar!");
        return;
    }

    const nomeCliente = document.getElementById("cliente-carrinho").value.trim();
    let mensagem = nomeCliente 
        ? `Olá! Meu nome é *${nomeCliente}* e gostaria de fazer o seguinte pedido:\n\n` 
        : `Olá! Gostaria de fazer o seguinte pedido pelo site:\n\n`;

    let valorTotal = 0;
    carrinho.forEach(item => {
        const subtotal = item.preco * item.qtd;
        valorTotal += subtotal;
        mensagem += `• ${item.qtd}x *${item.nome}* - R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
    });

    mensagem += `\n*Total do Pedido: R$ ${valorTotal.toFixed(2).replace('.', ',')}*`;
    mensagem += `\n\nComo podemos combinar o pagamento e a entrega/retirada?`;

    const url = `https://wa.me{TELEFONE_LOJA}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
}

function enviarWhatsApp(event) {
    event.preventDefault();
    const nome = document.getElementById("nome").value;
    const modelo = document.getElementById("modelo").value;
    const problema = document.getElementById("problema").value;

    const mensagem = `Olá! Meu nome é *${nome}*.\nAparelho: *${modelo}*\nServiço: *${problema}*\nGostaria de um orçamento!`;
    const url = `https://wa.me{TELEFONE_LOJA}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
}
