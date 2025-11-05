/*
O custo da cápsula será calculado por centímetro cúbico de volume interno útil (R$/cm³).
Volume do cilindro (cm³): Vc=π.r2
. Hcil, onde: r = raio da base [cm], Hcil = altura do cilindro [cm]
Volume da esfera (cm³): Vc= 4.(⅓) .π.r3
, onde: r = raio da esfera[cm]
Volume total da cápsula (cm³): Vcil + Vesfera
Preço unitário da pó por cm³ é R$ 0.005 (meio centavo)
Custo_total (R$)=Vcapsula (cm³) * preço_unitário (R$/cm³)
Volume tanque retangular = L *C * H, onde: L = largura (m), C = comprimento (m) e H = altura (m)
Preço unitário do remédio deve ser calculado sabendo que: 1 m³ = (100 cm)³ = 100 = 1.000.000 cm³,3
logo: o preço é 1.000.000 * 0.005, ou seja, R$ 5.000,00 (cinco mil) para 1 m³ de tanque.
Custo_total (R$)=Vtanque (m³) * preço_remédio_por_m³ (R$/m³)
*/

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
    let raio = 2
    let hCil = 8
    let hRet = 9
    let comp = 4
    let larg = 5

    let volEsf = calcularVolEsf(raio)
    let volCil = calcularVolCil(raio, hCil)
    let volTotal = calcularVoltotal(volCil, volEsf)
    let precoRe = custoTotalRemedio(volTotal)
    let volRet = calcularTanqueRet(hRet, comp, larg)
    let custoFinal = custoTotalTanque(volRet, precoRe)

    console.log(`O valor total a se pagar é R$ ${custoFinal.toFixed(2)}`)
}

principal()
