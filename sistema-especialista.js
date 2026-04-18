let arrayPerguntas = [
    {
        "id": "index",
        "pergunta": "É para limpeza pesada gordura ou desinfecção?",
        "sim": {"redireciona": "tipo_pesada"},
        "nao": {"redireciona": "tipo_leve"}
    },
    {
        "id": "tipo_pesada",
        "pergunta": "O foco é remover gordura?",
        "sim": {"redireciona": "gordura"},
        "nao": {"redireciona": "desinfeccao"}
    },
    {
        "id": "gordura",
        "pergunta": "A sujeira está muito incrustada?",
        "sim": {"resposta": "Desengordurante Industrial"},
        "nao": {"resposta": "Detergente Neutro"}
    },
    {
        "id": "desinfeccao",
        "pergunta": "O local possui mofo ou limo visível?",
        "sim": {"resposta": "Cloro em Gel"},
        "nao": {"resposta": "Água Sanitária"}
    },
    {
        "id": "tipo_leve",
        "pergunta": "A superfície é sensível (Vidro ou Madeira)?",
        "sim": {"redireciona": "sensivel"},
        "nao": {"redireciona": "acabamento"}
    },
    {
        "id": "sensivel",
        "pergunta": "A superfície é de vidro ou espelho?",
        "sim": {"resposta": "Limpa-Vidros"},
        "nao": {"resposta": "Álcool 70%"}
    },
    {
        "id": "acabamento",
        "pergunta": "O objetivo é dar brilho em móveis de madeira?",
        "sim": {"resposta": "Lustra-Móveis"},
        "nao": {"resposta": "Cera Líquida"}
    }
];

async function lerEntrada(mensagem) {
    process.stdout.write(mensagem + " sim/nao: ");
    let buffer = "";
    const stdin = process.stdin;
    stdin.resume();
    stdin.setEncoding('utf8');
    
    return new Promise((resolve) => {
        stdin.once('data', function(data) {
            buffer += data;
            stdin.pause();
            resolve(buffer); 
        });
    });
}

let descobriuAResposta = false;
let indicePergunta = "index";

async function iniciarSistema() {
    console.log("Sistema especialista para recomendação de produtos de limpeza\n");
    console.log("Responda com 'sim' ou 'nao'\n");
    
    while (descobriuAResposta == false) {
        for (const pergunta of arrayPerguntas) {
            if (pergunta.id == indicePergunta) {
                let respostaRaw = await lerEntrada(pergunta.pergunta);
            
                let resposta = respostaRaw.trim().toLowerCase();

                if (resposta == "sim") {
                    if ("resposta" in pergunta.sim) {
                        console.log("\nRecomendacao: " + pergunta.sim.resposta);
                        descobriuAResposta = true;
                    } else {
                        indicePergunta = pergunta.sim.redireciona;
                    }
                } else if (resposta == "nao" || resposta == "não") {
                    if ("resposta" in pergunta.nao) {
                        console.log("\nRecomendacao: " + pergunta.nao.resposta);
                        descobriuAResposta = true;
                    } else {
                        indicePergunta = pergunta.nao.redireciona;
                    }
                } else {
                    console.log("Por favor, digite apenas 'sim' ou 'nao'.");
                }
                break; 
            }
        }
    }
    process.exit();
}

iniciarSistema();