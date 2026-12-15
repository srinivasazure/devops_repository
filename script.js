function register() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (name === "" || email === "" || password === "") {
        document.getElementById("result").innerHTML =
            "Please fill all fields";
    } else {
        document.getElementById("result").innerHTML =
            "Registration Successful!";
    }
}
