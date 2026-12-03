const storageKey = "passwordRecords";

function getSavedAccounts() {
  const savedText = localStorage.getItem(storageKey);

  if (savedText === null) {
    return [];
  }

  try {
    const accounts = JSON.parse(savedText);

    if (Array.isArray(accounts)) {
      return accounts;
    }
  } catch (error) {
    return [];
  }

  return [];
}

function saveAccounts(accounts) {
  localStorage.setItem(storageKey, JSON.stringify(accounts));
}
