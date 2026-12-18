const form = document.querySelector("#chat-form");
const input = document.querySelector("#message-input");
const messages = document.querySelector("#messages");
const sendButton = document.querySelector("#send-button");
const welcome = document.querySelector("#welcome");
const history = [];

function addMessage(role, content, isError = false) {
  welcome?.remove();
  const article = document.createElement("article");
  article.className = `message ${role}${isError ? " error" : ""}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "You" : "✦";

  const body = document.createElement("div");
  body.className = "message-content";
  body.textContent = content;

  article.append(avatar, body);
  messages.append(article);
  messages.scrollTop = messages.scrollHeight;
  return article;
}

async function sendMessage(text) {
  const clean = text.trim();
  if (!clean || sendButton.disabled) return;

  addMessage("user", clean);
  input.value = "";
  sendButton.disabled = true;
  const pending = addMessage("assistant", "Thinking…");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: clean, history })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Something went wrong.");

    pending.querySelector(".message-content").textContent = data.reply;
    history.push({ role: "user", content: clean }, { role: "assistant", content: data.reply });
    if (history.length > 10) history.splice(0, history.length - 10);
  } catch (error) {
    pending.classList.add("error");
    pending.querySelector(".message-content").textContent = error.message;
  } finally {
    sendButton.disabled = false;
    input.focus();
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(input.value);
});

document.querySelector("#new-chat").addEventListener("click", () => {
  history.length = 0;
  messages.replaceChildren();
  messages.append(welcome.cloneNode(true));
  input.focus();
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => sendMessage(button.dataset.prompt));
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});