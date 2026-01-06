// Unsplash - banco de imagem
// https://source.unsplash.com/1600x900/?{NOME_DA_CIDADE}


const key = "96e307a5069c5fea0bf8253a8d99c419"

async function buscarCidade(cidadeDigitada) {
   const dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidadeDigitada}&appid=${key}&lang=pt_br&units=metric`)
    .then(resposta => resposta.json());

    console.log(dados)

    colocarDadosNaTela(dados)
}
// FUNCAO QUE "ESCREVE" NO HTML
function colocarDadosNaTela(dados) {
    // Se a API não encontrar a cidade, ela retorna um erro 404
    if (dados.cod === "404") {
        alert("Cidade não encontrada! Tente novamente.");
        // Se der erro, garantimos que a imagem continue escondida
        document.querySelector("#img-previsao").style.display = "none";
        return;
    }

    
    const elementoCidade = document.querySelector("#cidade");
    const elementoTemp = document.querySelector("#temp");
    const elementoDesc = document.querySelector("#descricao");
    const imgPrevisao = document.querySelector("#img-previsao");
    
 
    elementoCidade.innerHTML = "Tempo em " + dados.name;
    elementoTemp.innerHTML = Math.floor(dados.main.temp) + "°C";
    elementoDesc.innerHTML = dados.weather[0].description;


    
    elementoCidade.style.display = 'block';
    elementoTemp.style.display = 'block';
    elementoDesc.style.display = 'block';

    // configura o icone
   const iconCode = dados.weather[0].icon;
    imgPrevisao.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    imgPrevisao.style.display = "inline-block";

   const temp = dados.main.temp;
    let corFundo = "";

    if (temp < 15) {
        corFundo = "linear-gradient(180deg, #4facfe 0%, #00f2fe 100%)"; // Azul Gelado
    } else if (temp >= 15 && temp < 30) {
        corFundo = "linear-gradient(180deg, #00B4DB 0%, #0083B0 100%)"; // Azul Céu
    } else {
        corFundo = "linear-gradient(180deg, #f093fb 0%, #f5576c 100%)"; // Quente / Alaranjado
    }

    document.body.style.background = corFundo;
    document.body.style.backgroundSize = "cover";
}

// Função que é chamada quando clicamos no botão

function cliqueiNoBotao() {
    // Aqui pegamos o VALOR que está dentro do input
    const cidadeDigitada = document.querySelector("#input-cidade").value;

    if (cidadeDigitada === "") {
        alert("Por favor, digite o nome de uma cidade!");
    } else {
        buscarCidade(cidadeDigitada);
    }

}   

// Avisar o botão que ele deve reagir ao clique

document.querySelector("#btn-busca").addEventListener("click", cliqueiNoBotao)