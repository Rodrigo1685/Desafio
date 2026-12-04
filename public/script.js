const API_URL = 'http://localhost:3000/api/payments';

async function carregarEcalcularPagamentos() {
    const resultadoEl = document.getElementById('resultado');
    if (!resultadoEl) return;
    
    resultadoEl.innerText = "Buscando dados da API e calculando...";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const pagamentos = await response.json();
        const lista = Array.isArray(pagamentos) ? pagamentos : (pagamentos.data || pagamentos.items || []);

        const valorTotal = lista.reduce((soma, item) => {
            const valor = parseFloat(item.amount) || 0;
            return soma + valor;
        }, 0);

        const totalFormatado = valorTotal.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

        resultadoEl.innerText = 
            `💰 Valor Total Calculado: ${totalFormatado}\n` +
            `📊 Total de transações: ${lista.length}\n\n` +
            `--- Detalhes das Transações ---\n` +
            JSON.stringify(lista, null, 2);

    } catch (error) {
        resultadoEl.innerText = 
            `❌ Falha ao buscar dados (Failed to fetch)\n\n` +
            `Certifique-se de que o servidor Node.js está rodando em http://localhost:3000\n` +
            `Erro: ${error.message}`;
    }
}

async function dispararPagamento() {
    const resultadoEl = document.getElementById('resultado');
    const customerEmail = document.getElementById('customerEmail').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const currency = document.getElementById('currency').value;

    resultadoEl.innerText = "Enviando requisição POST...";

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                amount, 
                currency, 
                customerEmail, 
                reference: "teste-" + Date.now() 
            })
        });

        const dados = await response.json();

        if (!response.ok) {
            resultadoEl.innerText = `⚠️ Erro ${response.status}:\n` + JSON.stringify(dados, null, 2);
            return;
        }

        resultadoEl.innerText = `✅ Pagamento criado com sucesso!\n\n` + JSON.stringify(dados, null, 2);
        carregarEcalcularPagamentos();

    } catch (error) {
        resultadoEl.innerText = `❌ Erro ao enviar requisição: ${error.message}`;
    }
}

window.onload = () => {
    carregarEcalcularPagamentos();
};
