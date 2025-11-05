let resposta = document.getElementById('resposta')

function calcularVolEsf(raio) {
    return 4 * (1/3) * (Math.PI * raio * raio * raio)
}

function calcularVolCil(raio, hCil) {
    return (Math.PI * raio * raio) * hCil
}

function calcularVoltotal(volCil, volEsf) {
    return volCil + volEsf
}

function custoTotalRemedio(volTotal) {
    const precoPo = 0.005
    return volTotal * precoPo
}

function calcularTanqueRet(hRet, comp, larg) {
    return hRet * comp * larg
}

function custoTotalTanque(volRet, precoRe) {
    return volRet * precoRe
}

function principal() {
    let raio = Number(document.getElementById('raio').value)
    let hCil = Number(document.getElementById('hCil').value)
    let hRet = Number(document.getElementById('hRet').value)
    let comp = Number(document.getElementById('comp').value)
    let larg = Number(document.getElementById('larg').value)

resposta.innerHTML = ``

let volEsf = calcularVolEsf(raio)
let volCil = calcularVolCil(raio, hCil)
let volTotal = calcularVoltotal(volCil, volEsf)
let precoRe = custoTotalRemedio(volTotal)
let volRet = calcularTanqueRet(hRet, comp, larg)
let custoFinal = custoTotalTanque(volRet, precoRe)

console.log(`O valor total a se pagar é R$ ${custoFinal.toFixed(2)}`)
resposta.innerHTML += (`O valor total a se pagar é R$ ${custoFinal.toFixed(2)} <br>`)

}


