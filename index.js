const form = document.getElementById("formConsultaCep")
const campoCep = document.getElementById("campoCep")
const campoLogradouro = document.getElementById("campoLogradouro")
const campoComplemento = document.getElementById("campoComplemento")
const campoBairro = document.getElementById("campoBairro")
const campoUf = document.getElementById("campoUf")
const campoRegiao = document.getElementById("campoRegiao")

document.addEventListener("DOMContentLoaded", () => {
    const enderecoJSON = localStorage.getItem("enderecoSalvo")
    if (enderecoJSON) {

        const endereco = EnderecoCompleto.fromJSON(JSON.parse(enderecoJSON))
        preencherCampos(endereco)
    }
})


form.addEventListener("submit", async (e) => {
    e.preventDefault()
    consultaCep(e)
})




function consultaCep(event) {
    let cep = event.target.campoCep.value
    if (cep.includes("-")) {
        cep = cep.replace("-", "")
    }
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(resp => resp.json())
        .then(conteudo => {
            if (conteudo.erro) {
                alert("Cep não existente")
                return
            }
            const enderecoCompleto = new EnderecoCompleto(conteudo)
            preencherCampos(enderecoCompleto)
            salvarLocalmente(enderecoCompleto.toJSON())
        }).catch(erro => {
            alert(`Erro de buscar o cep: ${erro.message}`)
        })


}

function salvarLocalmente(endereco) {
    localStorage.setItem("enderecoSalvo", JSON.stringify(endereco))
}

function preencherCampos(endereco) {
    campoCep.value = endereco.cep
    campoLogradouro.value = endereco.logradouro
    campoComplemento.value = endereco.complemento
    campoBairro.value = endereco.bairro
    campoUf.value = endereco.uf
    campoRegiao.value = endereco.regiao
}



class EnderecoCompleto {
    constructor(conteudo) {
        this.cep = conteudo.cep
        this.logradouro = conteudo.logradouro
        this.complemento = conteudo.complemento
        this.bairro = conteudo.bairro
        this.uf = conteudo.uf
        this.regiao = conteudo.regiao
    }
    toJSON() {
        return {
            cep: this.cep,
            logradouro: this.logradouro,
            complemento: this.complemento,
            bairro: this.bairro,
            uf: this.uf,
            regiao: this.regiao
        }
    }
    static fromJSON(json) {
        return new EnderecoCompleto(json)
    }
}
