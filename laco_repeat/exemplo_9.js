const respostas = ["azul", "verde", "laranja"];
let indice = 0;
let cor = respostas[indice];
while (cor !== "laranja") {
    console.log("Resposta errada, tente de novo.");
    indice++;
    cor = respostas[indice];
}
console.log("Cor correta!");
