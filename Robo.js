  function enviar() {
    let input = document.getElementById("userInput");
    let texto = input.value.trim();
    let chatBox = document.getElementById("chatBox");

    if (texto === "") return;

    // mensagem do usuário
    let userMsg = document.createElement("div");
    userMsg.className = "message user";
    userMsg.innerText = texto;
    chatBox.appendChild(userMsg);

    input.value = "";

    // resposta do bot
    setTimeout(() => {
      let botMsg = document.createElement("div");
      botMsg.className = "message bot";

      if (texto.toLowerCase().includes("bem")) {
        botMsg.innerText = "Que bom! 😊 Como posso te ajudar hoje?";
      } else {
        botMsg.innerText = "Entendi! Me conta mais 👀";
      }

      chatBox.appendChild(botMsg);
      chatBox.scrollTop = chatBox.scrollHeight;
    }, 800);
  }