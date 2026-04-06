document.addEventListener("DOMContentLoaded", () => {

  const chatBox = document.getElementById("chatBox");
  const input = document.getElementById("messageInput");

  // 🧠 Memory (last topic)
  let lastTopic = "";

  // 🎲 Random response helper
  function randomResponse(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // 😊 Personality helper
  function addPersonality(text) {
    const emojis = ["😊", "🚀", "💡", "👀"];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    return text + " " + emoji;
  }

  window.sendMessage = function () {
    const text = input.value.trim();
    if (!text) return;

    const message = {
      sender: "user",
      text,
      time: new Date().toLocaleTimeString()
    };

    saveMessage(message);
    renderMessage(message);

    input.value = "";
    autoScroll();

    simulateAIResponse(text);
  };

  function renderMessage(msg) {
    const div = document.createElement("div");
    div.classList.add("message", msg.sender);
    div.innerText = msg.text;
    chatBox.appendChild(div);
  }

  function saveMessage(msg) {
    const messages = JSON.parse(localStorage.getItem("messages")) || [];
    messages.push(msg);
    localStorage.setItem("messages", JSON.stringify(messages));
  }

  function loadMessages() {
    const messages = JSON.parse(localStorage.getItem("messages")) || [];
    messages.forEach(renderMessage);
    autoScroll();
  }

  function autoScroll() {
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function simulateAIResponse(userText) {
    const typing = document.createElement("div");
    typing.classList.add("message", "ai");
    typing.innerText = "AI is typing...";
    chatBox.appendChild(typing);

    autoScroll();

    // ⏱️ Dynamic delay based on message length
    const delay = Math.min(2000, 500 + userText.length * 50);

    setTimeout(() => {
      typing.remove();

      const response = getAIResponse(userText);

      const aiMessage = {
        sender: "ai",
        text: response,
        time: new Date().toLocaleTimeString()
      };

      saveMessage(aiMessage);
      renderMessage(aiMessage);
      autoScroll();
    }, delay);
  }

  function getAIResponse(input) {
    input = input.toLowerCase();

    // 👋 Greetings
    if (input.includes("hello") || input.includes("hi")) {
      lastTopic = "greeting";
      return addPersonality(randomResponse([
        "Hey there!",
        "Hello! How can I help?",
        "Hi! What's on your mind?"
      ]));
    }

    // 💻 JavaScript
    if (input.includes("javascript")) {
      lastTopic = "javascript";
      return addPersonality(randomResponse([
        "JavaScript is a powerful language!",
        "JS is great for building interactive apps!",
        "You can do frontend and backend with JavaScript!"
      ]));
    }

    // ⚛️ React
    if (input.includes("react")) {
      lastTopic = "react";
      return addPersonality("React is a popular JavaScript library for building UI.");
    }

    // 📦 Projects
    if (input.includes("project")) {
      lastTopic = "project";
      return addPersonality(randomResponse([
        "That sounds like an interesting project!",
        "Projects are the best way to learn!",
        "Nice! What are you building?"
      ]));
    }

    // ❓ Question detection
    if (input.includes("?")) {
      return addPersonality("That's a great question! Let me think...");
    }

    // 🔁 Follow-up memory
    if (input.includes("more") || input.includes("tell me more")) {
      if (lastTopic === "javascript") {
        return addPersonality("You can use JavaScript for web apps, servers, and even mobile apps!");
      }
      if (lastTopic === "react") {
        return addPersonality("React uses components and makes UI reusable and fast.");
      }
      if (lastTopic === "project") {
        return addPersonality("Try building real-world apps to improve your skills!");
      }
    }

    // 🤖 Default
    return addPersonality(randomResponse([
      "That's interesting! Tell me more",
      "Hmm… can you explain a bit more?",
      "I’d love to understand that better"
    ]));
  }

  loadMessages();
});