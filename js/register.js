function validateForm() {
    console.log("Validate");
    let pw = document.getElementById("password").value;
    let cpPw = document.getElementById("confirmPassword").value;
    console.log(pw + "   : " + cpPw);
    // return pw === cpPw;

    if (pw === cpPw) {
        let email = document.getElementById("email").value;
        let pass = pw;
        sessionStorage.setItem("email", email);
        sessionStorage.setItem("pass", pass);
        window.location.href = "/index.html";
        return false;
    } else {
        alert("Password is not match!");
        return false;
    }
}