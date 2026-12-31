
let register = document.getElementById("register");
let login = document.getElementById("login");
let logout = document.getElementById("logout");
let heart = document.getElementById("heart");
let isLogin = sessionStorage.getItem("isLogin");

if (isLogin == 'true') {
    login.style.display = "none";
    logout.style.display = "";
    heart.style.display = "";
} else {
    login.style.display = "";
    logout.style.display = "none";
    heart.style.display = "none";
}

function logoutUser() {
    let sessionEmail = sessionStorage.getItem("email");
    let sessionpass = sessionStorage.getItem("pass");

    sessionStorage.clear();
    sessionStorage.setItem("isLogin", false);

    // login again
    sessionStorage.setItem("email", sessionEmail);
    sessionStorage.setItem("pass", sessionpass);

    alert("Logout successful!");
    window.location.href = "/index.html";
    return false;
}