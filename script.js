
// ===============================
// RESTAURA DADOS AO CARREGAR
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    const dadosSalvos = JSON.parse(localStorage.getItem("dadosCadastro"));

    if (dadosSalvos) {
        document.getElementById("cep").value = dadosSalvos.cep || "";
        document.getElementById("logradouro").value = dadosSalvos.logradouro || "";
        document.getElementById("bairro").value = dadosSalvos.bairro || "";
        document.getElementById("cidade").value = dadosSalvos.cidade || "";
        document.getElementById("estado").value = dadosSalvos.estado || "";
        document.getElementById("numero").value = dadosSalvos.numero || "";
    }
});

// ===============================
// BUSCA CEP COM FETCH + VIACEP
// ===============================
document.getElementById("cep").addEventListener("blur", (evento) => {
    const cepInformado = evento.target.value;

    // valida CEP
    if (!(cepInformado.length !== 8))
        return;

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            if (!data.erro) {
                document.getElementById("logradouro").value = data.logradouro;
                document.getElementById("bairro").value = data.bairro;
                document.getElementById("cidade").value = data.localidade;
                document.getElementById("estado").value = data.uf;

                salvarDados();
            } else {
                alert("CEP não encontrado");
            }
        })
        .catch(error => console.log("Erro ao buscar o CEP:", error));
});

// ===============================
// SALVA DADOS NO LOCALSTORAGE
// ===============================
function salvarDados() {
    const dadosCadastro = {
        cep: document.getElementById("cep").value,
        logradouro: document.getElementById("logradouro").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value,
        numero: document.getElementById("numero").value
    };

    localStorage.setItem("dadosCadastro", JSON.stringify(dadosCadastro));
}

// salva automaticamente ao digitar
document.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", salvarDados);
});

// ===============================
// RESET DO FORMULÁRIO
// ===============================
document.getElementById("limpar").addEventListener("click", () => {
    document.getElementById("formCadastro").reset();
    localStorage.removeItem("dadosCadastro");
});

// ===============================
// BLOQUEIA ENVIO DO FORMULÁRIO
// ===============================
