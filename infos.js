let matriculas = [
     { matricula: 0.1, nome: "Robozinho teste" },
    { matricula: 325, nome: "Anderson Santos" },
    { matricula: 200, nome: "Claudionor Elias" },
    { matricula: 275, nome: "Daniele Silva" },
    { matricula: 201, nome: "Emerson Montanari" },
    { matricula: 302, nome: "Ítalo Francisco" },
    { matricula: 309, nome: "Jonathan Francisco" },
    { matricula: 209, nome: "Jonathan Montanari" },
    { matricula: 204, nome: "Josimar Ribeiro" },
    { matricula: 301, nome: "Marcos Vicente" },
    { matricula: 206, nome: "Moises José" },
    { matricula: 207, nome: "Paulo José" },
    { matricula: 337, nome: "Raphael José Barza" },
    { matricula: 234, nome: "Thandala Tatares" },
    { matricula: 208, nome: "Wellington Robinson" },
    { matricula: 339, nome: "Cauã" }
];

function enviar() {
    let mat = document.getElementById("mat").value;
    let chegada = document.getElementById("chegada").value;
    let almocoS = document.getElementById("almoçoS").value;
    let almocoC = document.getElementById("almoçoC").value;
    let largou = document.getElementById("largou").value;

    // Procurar nome pela matrícula
    let registro = matriculas.find(p => p.matricula == mat);
    let nome = registro ? registro.nome : "MATRÍCULA NÃO CADASTRADA";

    // Carregar registros do localStorage
    let registros = JSON.parse(localStorage.getItem("registros")) || [];

    // Criar objeto completo
    let novoRegistro = {
        matricula: mat,
        nome: nome,
        chegada: chegada,
        almocoS: almocoS,
        almocoC: almocoC,
        largou: largou
    };

    // Salvar
    registros.push(novoRegistro);
    localStorage.setItem("registros", JSON.stringify(registros));

    alert("Registro salvo com sucesso!");
}
