let espiritoHeroico = ["Artoria Pendragon", "Gilgamesh", "Iskandar", "Diarmud", "Gilles de Rais", "Hassan-i-Sabbah", "Lancelot", "Santo Graal"]
let quantidadeDeExperiencia = [850, 1750, 2600, 3000, 5420, 8010, 9666, 18000]

for (let i = 0; i < espiritoHeroico.length; i++){

    let nome = espiritoHeroico[i]
    let ranking = quantidadeDeExperiencia[i]
    let nivel

if (ranking < 1000){
    nivel = "Ferro"

}else if(ranking >= 1001 && ranking <= 2000){
        nivel = "Broze"

} else if (ranking >= 2001 && ranking <= 5000){
    nivel = "Prata"

} else if (ranking >= 5000 && ranking < 7000){
    nivel = "Ouro"

} else if (ranking >= 7001 && ranking <= 8000){
    ranking = "Platina"

} else if (ranking>= 8001 && ranking <= 9000){
    nivel = "Ascendnte"

} else if (ranking >= 9001 && ranking <= 10000){
    nivel = "Imortal"

} else if (ranking > 10000){
    nivel = "Radiante"
}   

console.log(`o herói de nome ${nome} está no nivel ${ranking}`)

}