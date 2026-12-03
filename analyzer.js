const passwordInput = document.getElementById("passwordInput");
const showButton = document.getElementById("showButton");
const strengthLabel = document.getElementById("strengthLabel");
const strengthBar = document.getElementById("strengthBar");
const crackTimeText = document.getElementById("crackTime");
const tipsList = document.getElementById("tipsList");

const ruleItems = {
  length: document.getElementById("ruleLength"),
  upper: document.getElementById("ruleUpper"),
  lower: document.getElementById("ruleLower"),
  number: document.getElementById("ruleNumber"),
  special: document.getElementById("ruleSpecial")
};

function showTips(tips) {
  tipsList.innerHTML = "";

  for (const tip of tips) {
    const item = document.createElement("li");
    item.textContent = tip;
    tipsList.appendChild(item);
  }
}

function findUsernameInPassword(password, accounts) {
  const lowerPassword = password.toLowerCase();

  for (const account of accounts) {
    const username = String(account.username).toLowerCase();

    if (username.length >= 3 && lowerPassword.includes(username)) {
      return account;
    }
  }

  return null;
}

function showResults() {
  const password = passwordInput.value;
  const rules = getRuleResults(password);

  for (const rule in ruleItems) {
    ruleItems[rule].classList.toggle("met", password !== "" && rules[rule]);
  }

  if (password === "") {
    strengthLabel.textContent = "Nothing to check yet";
    strengthBar.className = "strength-bar";
    crackTimeText.textContent = "Type a password to see how long it might take to guess.";
    showTips(["Your tips will appear here."]);
    return;
  }

  const level = getStrengthLevel(password);
  const tips = getTips(password);
  const accounts = getSavedAccounts();

  const reusedAccount = accounts.find(function (account) {
    return account.password === password;
  });

  if (reusedAccount) {
    tips.push("You already use this password for " + reusedAccount.site + ". Use a different one for every account.");
  }

  const usernameAccount = findUsernameInPassword(password, accounts);

  if (usernameAccount) {
    tips.push("This password contains the username saved for " + usernameAccount.site + ". Leave names out of passwords.");
  }

  if (tips.length === 0) {
    tips.push("No problems found. Nice work.");
  }

  strengthLabel.textContent = getLevelName(level);
  strengthBar.className = "strength-bar " + level;
  crackTimeText.textContent = "A computer could guess this in " + getCrackTime(password) + ".";
  showTips(tips);
}

showButton.addEventListener("click", function () {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    showButton.textContent = "Hide";
  } else {
    passwordInput.type = "password";
    showButton.textContent = "Show";
  }
});

passwordInput.addEventListener("input", showResults);

const incomingPassword = sessionStorage.getItem("testPassword");

if (incomingPassword) {
  passwordInput.value = incomingPassword;
  sessionStorage.removeItem("testPassword");
}

showResults();
