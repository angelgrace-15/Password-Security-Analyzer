const accountForm = document.getElementById("accountForm");
const formTitle = document.getElementById("formTitle");
const siteInput = document.getElementById("siteInput");
const usernameInput = document.getElementById("usernameInput");
const passwordInput = document.getElementById("passwordInput");
const saveButton = document.getElementById("saveButton");
const cancelButton = document.getElementById("cancelButton");
const formMessage = document.getElementById("formMessage");
const searchBox = document.getElementById("searchBox");
const accountList = document.getElementById("accountList");
const healthText = document.getElementById("healthText");
const exportButton = document.getElementById("exportButton");
const clearButton = document.getElementById("clearButton");

let editingId = null;

function resetForm() {
  accountForm.reset();
  editingId = null;
  formTitle.textContent = "Add an account";
  saveButton.textContent = "Save account";
  cancelButton.hidden = true;
}

function makeButton(text, extraClass, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "button button-outline button-small " + extraClass;
  button.textContent = text;
  button.addEventListener("click", onClick);
  return button;
}

function startEditing(account) {
  editingId = account.id;
  siteInput.value = account.site;
  usernameInput.value = account.username;
  passwordInput.value = account.password;
  formTitle.textContent = "Edit account";
  saveButton.textContent = "Update account";
  cancelButton.hidden = false;
  formMessage.textContent = "";
  siteInput.focus();
}

function deleteAccount(account) {
  if (!confirm("Delete the account for " + account.site + "?")) {
    return;
  }

  const remaining = getSavedAccounts().filter(function (item) {
    return item.id !== account.id;
  });

  saveAccounts(remaining);
  showAccounts();
}

function showHealth(accounts) {
  if (accounts.length === 0) {
    healthText.textContent = "";
    return;
  }

  let strongCount = 0;

  for (const account of accounts) {
    const level = getStrengthLevel(account.password);

    if (level === "strong" || level === "very-strong") {
      strongCount = strongCount + 1;
    }
  }

  healthText.textContent = strongCount + " of " + accounts.length + " saved passwords are strong.";
}

function makeAccountCard(account) {
  const card = document.createElement("article");
  card.className = "account-card";

  const top = document.createElement("div");
  top.className = "account-top";

  const siteName = document.createElement("h3");
  siteName.textContent = account.site;

  const level = getStrengthLevel(account.password);
  const badge = document.createElement("span");
  badge.className = "badge " + level;
  badge.textContent = getLevelName(level);

  top.appendChild(siteName);
  top.appendChild(badge);

  const username = document.createElement("p");
  username.className = "account-username";
  username.textContent = account.username;

  const passwordText = document.createElement("p");
  passwordText.className = "account-password";
  passwordText.textContent = "••••••••";

  const buttons = document.createElement("div");
  buttons.className = "button-row";

  const showButton = makeButton("Show", "", function () {
    if (showButton.textContent === "Show") {
      passwordText.textContent = account.password;
      showButton.textContent = "Hide";
    } else {
      passwordText.textContent = "••••••••";
      showButton.textContent = "Show";
    }
  });

  const checkButton = makeButton("Check strength", "", function () {
    sessionStorage.setItem("testPassword", account.password);
    window.location.href = "analyzer.html";
  });

  const editButton = makeButton("Edit", "", function () {
    startEditing(account);
  });

  const deleteButton = makeButton("Delete", "delete-button", function () {
    deleteAccount(account);
  });

  buttons.appendChild(showButton);
  buttons.appendChild(checkButton);
  buttons.appendChild(editButton);
  buttons.appendChild(deleteButton);

  card.appendChild(top);
  card.appendChild(username);
  card.appendChild(passwordText);
  card.appendChild(buttons);

  return card;
}

function showAccounts() {
  const accounts = getSavedAccounts();
  const searchText = searchBox.value.trim().toLowerCase();

  accountList.innerHTML = "";
  showHealth(accounts);
  exportButton.disabled = accounts.length === 0;
  clearButton.disabled = accounts.length === 0;

  if (accounts.length === 0) {
    accountList.innerHTML = '<div class="empty"><p>Nothing saved yet. Add your first demo account using the form.</p><a class="button button-primary" href="#addSection">Add account</a></div>';
    return;
  }

  const matches = accounts.filter(function (account) {
    return account.site.toLowerCase().includes(searchText) || account.username.toLowerCase().includes(searchText);
  });

  if (matches.length === 0) {
    accountList.innerHTML = '<div class="empty"><p>No accounts match your search.</p></div>';
    return;
  }

  for (const account of matches) {
    accountList.appendChild(makeAccountCard(account));
  }
}

accountForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const site = siteInput.value.trim();
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (site === "" || username === "" || password === "") {
    formMessage.textContent = "Please fill in every box.";
    return;
  }

  const accounts = getSavedAccounts();

  const alreadySaved = accounts.some(function (account) {
    return account.id !== editingId && account.site.toLowerCase() === site.toLowerCase() && account.username.toLowerCase() === username.toLowerCase();
  });

  if (alreadySaved) {
    formMessage.textContent = "That account is already saved.";
    return;
  }

  if (editingId === null) {
    accounts.push({ id: Date.now(), site: site, username: username, password: password });
  } else {
    for (const account of accounts) {
      if (account.id === editingId) {
        account.site = site;
        account.username = username;
        account.password = password;
      }
    }
  }

  saveAccounts(accounts);
  resetForm();
  formMessage.textContent = "Account saved.";
  showAccounts();
});

cancelButton.addEventListener("click", function () {
  resetForm();
  formMessage.textContent = "";
});

exportButton.addEventListener("click", function () {
  if (!confirm("The exported file keeps passwords as plain text. Only export demo passwords. Continue?")) {
    return;
  }

  const text = JSON.stringify(getSavedAccounts(), null, 2);
  const file = new Blob([text], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "passguard-vault.json";
  link.click();
  URL.revokeObjectURL(link.href);
});

clearButton.addEventListener("click", function () {
  if (!confirm("Delete every saved account? This cannot be undone.")) {
    return;
  }

  saveAccounts([]);
  resetForm();
  formMessage.textContent = "All accounts deleted.";
  showAccounts();
});

searchBox.addEventListener("input", showAccounts);

const incomingPassword = sessionStorage.getItem("savePassword");

if (incomingPassword) {
  passwordInput.value = incomingPassword;
  sessionStorage.removeItem("savePassword");
  formMessage.textContent = "Password filled in from the generator. Add a website and a username.";
}

showAccounts();
