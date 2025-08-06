const display = document.getElementById("display");
const botoes = document.querySelectorAll("button");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    const valor = botao.textContent;

    if (valor === "C") {
      display.value = ""; // limpa tela
    } else if (valor === "=") {
      try {
        display.value = eval(display.value); // calcula
      } catch {
        display.value = "Erro";
      }
    } else {
      display.value += valor; // adiciona valor
    }
  });
});
