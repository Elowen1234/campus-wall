const API = "https://Elowen.pythonanywhere.com";

// 注册
async function register() {
    let username = document.getElementById("regUser").value;
    let password = document.getElementById("regPwd").value;
    let nickname = document.getElementById("regNick").value;
    let res = await fetch(API + "/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, nickname })
    });
    let data = await res.json();
    alert(data.msg);
}

// 登录
async function login() {
    let username = document.getElementById("loginUser").value;
    let password = document.getElementById("loginPwd").value;
    let res = await fetch(API + "/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });
    let data = await res.json();
    if (data.success) {
        localStorage.setItem("nowUser", JSON.stringify(data.user));
        location.href = "index.html";
    } else {
        alert(data.msg);
    }
}