function validateForm(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;
}

//Reset previous messages
document.getElementById("usernameError").innerHTML = "";
document.getElementById("passwordError").innerHTML = "";
document.getElementById("emailError").innerHTML = "";
document.getElementById("result").innerHTML= "";

let valid = true;

//Username validation

let usernameRegex = /^[a-zA-Z0-9]{7,}$/;
if(!usernameRegex.test(username)){
    document.getElementById("usernameError").innerHTML = "Username must be at least 7 characters long and contain only letters and numbers.";
    valid = false;
}