function sendMessage() {
  let input = document.getElementById("input");
  let chat = document.getElementById("chat");

  let userText = input.value;

  if (userText === "") return;

  // user message
  chat.innerHTML += `<p><b>You:</b> ${userText}</p>`;

  // robot reply (simple AI logic)
  let reply = getRobotReply(userText);

  setTimeout(() => {
    chat.innerHTML += `<p><b>Robot 🤖:</b> ${reply}</p>`;
    chat.scrollTop = chat.scrollHeight;
  }, 500);

  input.value = "";
}

function getRobotReply(text) {
  text = text.toLowerCase();

  if (text.includes("hello")) return "Hello Friend 👋";
  if (text.includes("how are you")) return "I'm A Robot🤖";
  if (text.includes("name")) return "My Name Is RoboAI";
  if (text.includes("html")) return "HTML Means Structure Of Website 📄";

  return "Sorry ! I Not Understand Your Question.. 😅";
// return "Answer";
}