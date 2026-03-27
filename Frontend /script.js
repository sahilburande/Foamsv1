function signup() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;

    // Empty check
    if (username === "" || password === "" || confirm === "") {
        alert("Please fill all fields");
        return;
    }

    // Password match
    if (password !== confirm) {
        alert("Passwords do not match");
        return;
    }

    // Password strength
    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let exists = users.find(user => user.username === username);

    if (exists) {
        alert("User already exists!");
        return;
    }

    users.push({ username, password });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful!");
    window.location.href = "login.html";
}

function login() {
    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let validUser = users.find(user => 
        user.username === username && user.password === password
    );

    if (validUser) {
    localStorage.setItem("loggedInUser", username);

    // Show success popup
    document.body.innerHTML += `
        <div class="success-popup">
            ✔ Login Successful
        </div>
    `;

    setTimeout(() => {
        window.location.href = "home.html";
    }, 1500);
    } else {
        alert("Invalid credentials!");
    }
}