import { buscarPrecos } from './api.js';

let moedas = []
let listaMoedas = document.getElementById('listaMoedas')

function renderizar(dados) { //map pega item por item de um array para fazer o que quiser
    listaMoedas.innerHTML = dados.map(({nome,preco}) => `
    <div class="moeda">
        <h3> ${nome} </h3>   
        <p class="preco"> ${preco} </p>
    </div>
    
    `).join('')
}

async function atualizar() {
    try {
        const dados = await buscarPrecos()

        moedas = [
            { nome: 'bitcoin', preco: dados.bitcoin.brl },
            { nome: 'ethereum', preco: dados.ethereum.brl },
            { nome: 'cardano', preco: dados.cardano.brl },
            { nome: 'dogecoin', preco: dados.dogecoin.brl },
            { nome: 'litecoin', preco: dados.litecoin.brl },
        ]

        renderizar(moedas)

    } catch (err) {
        console.log("Deu ruim na atualização");
    }
}
atualizar()