const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const chatArea = document.getElementById("chatArea");

const voiceBtn = document.getElementById("voiceBtn");
const voiceScreen = document.getElementById("voiceScreen");
const closeVoice = document.getElementById("closeVoice");

const menuBtn = document.getElementById("menuBtn");


// SEND MESSAGE

function sendMessage() {
    const message = messageInput.value.trim();

    if (!message) return;

    const welcome = chatArea.querySelector(".welcome-message");

    if (welcome) {
        welcome.remove();
    }

    addMessage(message, "user");

    messageInput.value = "";

    // Temporary response until AI API is connected
    setTimeout(() => {
        addMessage(
            "سلام! من کایرون هستم. اتصال هوش مصنوعی در مرحله بعد فعال می‌شود.",
            "ai"
        );
    }, 700);
}


// ADD MESSAGE

function addMessage(text, type) {
    const message = document.createElement("div");

    message.className = "message " + type;
    message.textContent = text;

    chatArea.appendChild(message);

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
}


// BUTTON EVENTS

sendBtn.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});


// VOICE SCREEN

voiceBtn.addEventListener("click", function() {
    voiceScreen.classList.add("active");
});

closeVoice.addEventListener("click", function() {
    voiceScreen.classList.remove("active");
});


// MENU


// ===== KAIRON MENU SYSTEM =====

const sideMenu = document.getElementById("sideMenu");
const menuOverlay = document.getElementById("menuOverlay");

function openMenu() {
    sideMenu.classList.add("active");
    menuOverlay.classList.add("active");
}

function closeMenu() {
    sideMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
}

menuBtn.addEventListener("click", openMenu);

menuOverlay.addEventListener("click", closeMenu);

// Close menu with Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});

// Menu buttons
document.getElementById("newChatBtn").addEventListener("click", function() {
    closeMenu();

    chatArea.innerHTML = "";

    const welcome = document.createElement("div");
    welcome.className = "welcome-message";

    const heading = document.createElement("h2");
    heading.textContent = "Welcome to KAIRON";

    const paragraph = document.createElement("p");
    paragraph.textContent = "How can I help you today?";

    welcome.appendChild(heading);
    welcome.appendChild(paragraph);

    chatArea.appendChild(welcome);
});
document.getElementById("historyBtn").addEventListener("click", function() {
    alert("تاریخچه گفتگوها در مراحل بعدی فعال می‌شود.");
});

document.getElementById("settingsBtn").addEventListener("click", function() {
    alert("تنظیمات KAIRON به‌زودی تکمیل می‌شود.");
});

document.getElementById("accountBtn").addEventListener("click", function() {
    alert("سیستم حساب کاربری در مراحل بعدی ساخته می‌شود.");
});
