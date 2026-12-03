const generatedPassword = document.getElementById("generatedPassword");
const lengthInput = document.getElementById("lengthInput");
const minusButton = document.getElementById("minusButton");
const plusButton = document.getElementById("plusButton");
const modeRandom = document.getElementById("modeRandom");
const modePassphrase = document.getElementById("modePassphrase");
const randomOptions = document.getElementById("randomOptions");
const upperOption = document.getElementById("upperOption");
const numberOption = document.getElementById("numberOption");
const symbolOption = document.getElementById("symbolOption");
const generateButton = document.getElementById("generateButton");
const copyButton = document.getElementById("copyButton");
const testButton = document.getElementById("testButton");
const saveButton = document.getElementById("saveButton");
const strengthBadge = document.getElementById("strengthBadge");
const message = document.getElementById("message");
const passwordCard = document.getElementById("passwordCard");
const generationStatus = document.getElementById("generationStatus");
const generationTitle = document.getElementById("generationTitle");
const generationMessage = document.getElementById("generationMessage");

let generationInProgress = false;
let generationTimer = null;

const words = [
  "river", "candle", "maple", "orange", "pillow", "garden", "rocket", "silver", "window", "thunder",
  "cactus", "marble", "button", "pepper", "violet", "anchor", "bridge", "cloud", "dragon", "ember",
  "falcon", "ginger", "harbor", "island", "jungle", "kettle", "lantern", "meadow", "nectar", "otter",
  "planet", "quartz", "ribbon", "sunset", "tiger", "umbrella", "velvet", "walnut", "yellow", "zebra",
  "acorn", "breeze", "copper", "daisy", "eagle", "forest", "glacier", "honey", "iceberg", "jasmine",
  "koala", "lemon", "mango", "noodle", "olive", "panda", "quiver", "raven", "saddle", "tulip",
  "unicorn", "valley", "whistle", "yogurt", "almond", "beacon", "comet", "dolphin", "echo", "feather",
  "galaxy", "hammock", "ivory", "jigsaw", "kitten", "lagoon", "monkey", "needle", "orchid", "puzzle",
  "quokka", "robin", "spruce", "turtle", "ultra", "voyage", "willow", "xylophone", "yonder", "zephyr"
];

function getRandomNumber(max) {
  const values = new Uint32Array(1);
  window.crypto.getRandomValues(values);
  return values[0] % max;
}

function pickCharacter(characters) {
  return characters.charAt(getRandomNumber(characters.length));
}

function getLength() {
  let length = parseInt(lengthInput.value, 10);

  if (isNaN(length)) {
    length = 12;
  }

  if (length < 6) {
    length = 6;
  }

  if (length > 32) {
    length = 32;
  }

  lengthInput.value = length;
  return length;
}

function shuffle(characters) {
  for (let i = characters.length - 1; i > 0; i = i - 1) {
    const j = getRandomNumber(i + 1);
    const saved = characters[i];
    characters[i] = characters[j];
    characters[j] = saved;
  }
}

function makeRandomPassword() {
  const length = getLength();
  const groups = ["abcdefghijklmnopqrstuvwxyz"];

  if (upperOption.checked) {
    groups.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  }

  if (numberOption.checked) {
    groups.push("0123456789");
  }

  if (symbolOption.checked) {
    groups.push("!@#$%^&*()-_=+?");
  }

  const allCharacters = groups.join("");
  const characters = [];

  for (const group of groups) {
    characters.push(pickCharacter(group));
  }

  while (characters.length < length) {
    characters.push(pickCharacter(allCharacters));
  }

  shuffle(characters);
  return characters.join("");
}

function makePassphrase() {
  const chosen = [];

  while (chosen.length < 4) {
    const word = words[getRandomNumber(words.length)];

    if (!chosen.includes(word)) {
      chosen.push(word);
    }
  }

  const capitalIndex = getRandomNumber(chosen.length);
  chosen[capitalIndex] = chosen[capitalIndex].charAt(0).toUpperCase() + chosen[capitalIndex].slice(1);

  const number = getRandomNumber(90) + 10;
  return chosen.join("-") + "-" + number;
}

function makePassword() {
  if (generationInProgress) {
    window.clearTimeout(generationTimer);
  }

  generationInProgress = true;
  passwordCard.setAttribute("aria-busy", "true");
  generationStatus.hidden = false;
  generatedPassword.value = "";
  strengthBadge.textContent = "Generating...";
  strengthBadge.className = "badge";
  message.textContent = "";
  generateButton.disabled = true;
  copyButton.disabled = true;
  testButton.disabled = true;
  saveButton.disabled = true;

  generationTitle.textContent = "Creating your password";
  generationMessage.textContent = "Selecting secure characters...";
  generationStatus.classList.remove("is-complete");

  generationTimer = window.setTimeout(function () {
    generationMessage.textContent = modePassphrase.checked
      ? "Choosing words and arranging them securely..."
      : "Mixing letters, numbers and symbols...";
  }, 260);

  generationTimer = window.setTimeout(function () {
    const password = modePassphrase.checked ? makePassphrase() : makeRandomPassword();
    generatedPassword.value = password;

    const level = getStrengthLevel(password);
    strengthBadge.textContent = getLevelName(level);
    strengthBadge.className = "badge " + level;
    generationTitle.textContent = "Your password is ready";
    generationMessage.textContent = "Generated locally in your browser.";
    generationStatus.classList.add("is-complete");
    generationInProgress = false;
    passwordCard.setAttribute("aria-busy", "false");
    generateButton.disabled = false;
    copyButton.disabled = false;
    testButton.disabled = false;
    saveButton.disabled = false;
  }, 850);
}

function updateMode() {
  const passphraseOn = modePassphrase.checked;
  randomOptions.hidden = passphraseOn;
  makePassword();
}

minusButton.addEventListener("click", function () {
  lengthInput.value = Number(lengthInput.value) - 1;
  makePassword();
});

plusButton.addEventListener("click", function () {
  lengthInput.value = Number(lengthInput.value) + 1;
  makePassword();
});

modeRandom.addEventListener("change", updateMode);
modePassphrase.addEventListener("change", updateMode);
lengthInput.addEventListener("change", makePassword);
upperOption.addEventListener("change", makePassword);
numberOption.addEventListener("change", makePassword);
symbolOption.addEventListener("change", makePassword);
generateButton.addEventListener("click", makePassword);

copyButton.addEventListener("click", function () {
  if (generationInProgress || !generatedPassword.value) return;
  if (!navigator.clipboard) {
    message.textContent = "Copying is not available in this browser. Select the password and copy it by hand.";
    return;
  }

  navigator.clipboard.writeText(generatedPassword.value).then(function () {
    message.textContent = "Copied to your clipboard.";
  });
});

testButton.addEventListener("click", function () {
  if (generationInProgress || !generatedPassword.value) return;
  sessionStorage.setItem("testPassword", generatedPassword.value);
  window.location.href = "analyzer.html";
});

saveButton.addEventListener("click", function () {
  if (generationInProgress || !generatedPassword.value) return;
  sessionStorage.setItem("savePassword", generatedPassword.value);
  window.location.href = "vault.html";
});

makePassword();
