const commonPasswords = ["password", "password1", "123456", "12345678", "qwerty", "abc123", "letmein", "admin", "welcome", "iloveyou"];

const levelNames = {
  "weak": "Weak",
  "medium": "Medium",
  "strong": "Strong",
  "very-strong": "Very strong"
};

function getRuleResults(password) {
  return {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password)
  };
}

function getStrengthLevel(password) {
  const rules = getRuleResults(password);
  let score = 0;

  for (const rule in rules) {
    if (rules[rule]) {
      score = score + 1;
    }
  }

  if (commonPasswords.includes(password.toLowerCase())) {
    return "weak";
  }

  if (score === 5 && password.length >= 12) {
    return "very-strong";
  }

  if (score === 5) {
    return "strong";
  }

  if (score >= 3) {
    return "medium";
  }

  return "weak";
}

function getLevelName(level) {
  return levelNames[level];
}

function getTips(password) {
  const rules = getRuleResults(password);
  const tips = [];

  if (!rules.length) {
    tips.push("Use at least 8 characters.");
  }

  if (!rules.upper) {
    tips.push("Add a capital letter.");
  }

  if (!rules.lower) {
    tips.push("Add a small letter.");
  }

  if (!rules.number) {
    tips.push("Add a number.");
  }

  if (!rules.special) {
    tips.push("Add a special character such as @ or #.");
  }

  if (commonPasswords.includes(password.toLowerCase())) {
    tips.push("This password is very common. Pick something less predictable.");
  }

  if (/(.)\1\1/.test(password)) {
    tips.push("Avoid repeating the same character three times in a row.");
  }

  return tips;
}

function getCrackTime(password) {
  let poolSize = 0;

  if (/[a-z]/.test(password)) {
    poolSize = poolSize + 26;
  }

  if (/[A-Z]/.test(password)) {
    poolSize = poolSize + 26;
  }

  if (/[0-9]/.test(password)) {
    poolSize = poolSize + 10;
  }

  if (/[^A-Za-z0-9]/.test(password)) {
    poolSize = poolSize + 32;
  }

  const guesses = Math.pow(poolSize, password.length) / 2;
  let time = guesses / 10000000000;

  if (time < 1) {
    return "less than a second";
  }

  const units = [
    ["second", 60],
    ["minute", 60],
    ["hour", 24],
    ["day", 365],
    ["year", 100]
  ];

  for (const unit of units) {
    if (time < unit[1]) {
      const rounded = Math.round(time);

      if (rounded === 1) {
        return "about 1 " + unit[0];
      }

      return "about " + rounded + " " + unit[0] + "s";
    }

    time = time / unit[1];
  }

  return "centuries";
}
