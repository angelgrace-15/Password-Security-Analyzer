const savedCountText = document.getElementById("statSaved");
const reusedCountText = document.getElementById("statReused");

function countReusedAccounts(accounts) {
  let reusedCount = 0;

  for (const account of accounts) {
    let samePasswordCount = 0;

    for (const otherAccount of accounts) {
      if (otherAccount.password === account.password) {
        samePasswordCount = samePasswordCount + 1;
      }
    }

    if (samePasswordCount > 1) {
      reusedCount = reusedCount + 1;
    }
  }

  return reusedCount;
}

const savedAccounts = getSavedAccounts();

savedCountText.textContent = savedAccounts.length;
reusedCountText.textContent = countReusedAccounts(savedAccounts);

