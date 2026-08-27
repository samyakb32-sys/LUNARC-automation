// Handles everything the chat widget does in the browser: sending the
// customer's message to our Flask backend, and showing the reply.

const messagesBox = document.getElementById("messages");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");

// Add a single chat bubble to the conversation.
// `sender` is either "user" or "bot" - it controls which side and color the
// bubble appears on (styled in style.css).
function addMessage(text, sender) {
  const row = document.createElement("div");
  row.className = `msg-row ${sender}`;

  const bubble = document.createElement("div");
  bubble.className = `bubble ${sender}`;
  bubble.textContent = text;

  row.appendChild(bubble);
  messagesBox.appendChild(row);
  messagesBox.scrollTop = messagesBox.scrollHeight;
  return row;
}

// Show the three-dot "typing" animation while we wait for the AI's reply.
function showTypingIndicator() {
  const row = document.createElement("div");
  row.className = "msg-row bot";
  row.innerHTML = `<div class="typing"><span></span><span></span><span></span></div>`;
  messagesBox.appendChild(row);
  messagesBox.scrollTop = messagesBox.scrollHeight;
  return row;
}

// Send a message to the backend and display the AI's reply once it arrives.
async function sendMessage(text) {
  addMessage(text, "user");
  const typingRow = showTypingIndicator();

  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });

    const data = await response.json();
    typingRow.remove();
    addMessage(data.reply, "bot");
  } catch (error) {
    typingRow.remove();
    addMessage("Sorry, something went wrong. Please try again.", "bot");
  }
}

// Handle the user typing a message and hitting Send.
chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  chatInput.value = "";
  sendMessage(text);
});

// Clicking a suggestion chip sends that message immediately.
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    sendMessage(chip.dataset.message);
  });
});
