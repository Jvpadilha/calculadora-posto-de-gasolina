let combustivelSelect = document.getElementById("combustivel");
let litrosInput = document.getElementById("litros");
let resultado = document.getElementById("resultado");
let botao = document.getElementById("btnCalcular");

/* PREÇOS DOS COMBUSTÍVEIS */
let precos = {
    gasolina: 6.69,
    etanol: 5.85,
    diesel: 6.10
};

/*FORMATAR MOEDA*/
let formatarMoeda = (valor) => {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
};

/*VALIDAR DADOS*/
let validarDados = (combustivel, litros) => {

    if (combustivel === "" || litros === "") {
        alert("Preencha todos os campos!");
        return false;
    }

    if (isNaN(litros)) {
        alert("Digite apenas números válidos!");
        return false;
    }

    if (litros <= 0) {
        alert("O valor deve ser maior que zero!");
        return false;
    }

    return true;
};

/*CALCULAR ABASTECIMENTO*/
let calcularAbastecimento = () => {

    let tipo = combustivelSelect.value;
    let litros = parseFloat(litrosInput.value);

    if (!validarDados(tipo, litrosInput.value)) return;

    let preco = precos[tipo];
    let total = litros * preco;

    resultado.textContent =
        `Total a pagar: ${formatarMoeda(total)}`;
};

/*ATUALIZAR VALOR*/
let atualizarValor = () => {
    calcularAbastecimento();
};

/*EVENTOS*/

botao.addEventListener("click", atualizarValor);

/*ENTER mantém dados*/
document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        calcularAbastecimento();
    }
});