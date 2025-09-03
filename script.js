// Google Apps ScriptでデプロイしたURLをここに設定
const apiUrl = "https://script.google.com/macros/s/AKfycbyV7oJQdApNKzpe7SK7kjNRyPBFpJX04yeph1XEg23dnutu3ueM4Ise51AFoTfpeQag/exec";

// ローディング表示・非表示
function showLoading() {
  document.getElementById("loadingOverlay").classList.add("active");
}
function hideLoading() {
  document.getElementById("loadingOverlay").classList.remove("active");
}

async function createUser() {
  const name = document.getElementById("newUser").value.trim();
  if (!name) {
    alert("利用者番号を入力してください。");
    return;
  }

  showLoading();
  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      body: JSON.stringify({ action: "create", name: name })
    });
    const data = await res.json();
    if (data.success) {
      document.getElementById("createResult").textContent = 
        `ユーザー「${name}」を登録しました。（初期残高: ${data.gaha} 我破）`;
    } else {
      document.getElementById("createResult").textContent = 
        `エラー: ${data.message}`;
    }
  } finally {
    hideLoading();
  }
}

async function checkBalance() {
  const name = document.getElementById("username").value.trim();
  if (!name) {
    alert("利用者番号を入力してください。");
    return;
  }

  showLoading();
  try {
    const res = await fetch(`${apiUrl}?name=${encodeURIComponent(name)}`);
    const data = await res.json();
    if (data.gaha !== undefined) {
      document.getElementById("balance").textContent = `残高: ${data.gaha} 我破`;
    } else {
      alert("その利用者番号は存在していません。");
    }
  } finally {
    hideLoading();
  }
}

async function updateBalance(amount) {
  const name = document.getElementById("username").value.trim();
  if (!name) {
    alert("利用者番号を入力してください。");
    return;
  }

  showLoading();
  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      body: JSON.stringify({ action: "update", name: name, change: amount })
    });
    const data = await res.json();
    if (data.gaha !== undefined) {
      document.getElementById("balance").textContent = `残高: ${data.gaha} 我破`;
    } else {
      alert("更新に失敗しました。");
    }
  } finally {
    hideLoading();
  }
}

// 右クリック禁止
document.addEventListener('contextmenu', function(e) {
  e.preventDefault();
});
