const form = document.querySelector("#message-form");
const nameInput = document.querySelector("#name");
const messageInput = document.querySelector("#message");
const status = document.querySelector("#status");
const messageList = document.querySelector("#messages");

const settings = window.APP_CONFIG;
const isConfigured = settings?.supabaseUrl && settings?.supabasePublishableKey;

function apiUrl(query = "") {
  return `${settings.supabaseUrl.replace(/\/$/, "")}/rest/v1/messages${query}`;
}

function requestHeaders(extra = {}) {
  return {
    apikey: settings.supabasePublishableKey,
    Authorization: `Bearer ${settings.supabasePublishableKey}`,
    "Content-Type": "application/json",
    ...extra,
  };
}

function renderMessages(messages) {
  messageList.replaceChildren();
  for (const item of messages) {
    const row = document.createElement("li");
    const author = document.createElement("strong");
    const body = document.createElement("span");
    author.textContent = item.name;
    body.textContent = item.message;
    row.append(author, body);
    messageList.append(row);
  }
}

async function loadMessages() {
  const response = await fetch(apiUrl("?select=id,name,message,created_at&order=created_at.desc&limit=50"), {
    headers: requestHeaders(),
  });
  if (!response.ok) throw new Error("Could not load messages. Check the database setup and access policies.");
  renderMessages(await response.json());
}

if (!isConfigured) {
  status.textContent = "Add your Supabase project settings to config.js to connect the guestbook.";
  form.querySelector("button").disabled = true;
} else {
  loadMessages().then(() => {
    status.textContent = "Connected. Add a message to the guestbook.";
  }).catch((error) => {
    status.textContent = error.message;
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!isConfigured) return;

  const entry = {
    name: nameInput.value.trim(),
    message: messageInput.value.trim(),
  };
  if (!entry.name || !entry.message) return;

  const button = form.querySelector("button");
  button.disabled = true;
  status.textContent = "Saving…";
  try {
    const response = await fetch(apiUrl(), {
      method: "POST",
      headers: requestHeaders({ Prefer: "return=minimal" }),
      body: JSON.stringify(entry),
    });
    if (!response.ok) throw new Error("Could not save the message. Check the database access policies.");
    form.reset();
    await loadMessages();
    status.textContent = "Message saved.";
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
