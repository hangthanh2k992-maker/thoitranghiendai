function login() {
    // email and pass from login form
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    // email and pass from session
    let sessionEmail = sessionStorage.getItem("email");
    let sessionpass = sessionStorage.getItem("pass");


    if (email === sessionEmail && pass === sessionpass) {
        // set isLogin = true
        // navigate to index page
        sessionStorage.setItem("isLogin", true);
        window.location.href = "/index.html";
    } else {
        // alert email hoac password khong dung
        alert("email hoac password khong dung");
    }
    return false;
}