function signup() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (!user || !pass) {
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem("quizUser", user);
  localStorage.setItem("quizPass", pass);

  alert("Sign Up Successful!");
}

function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  let savedUser = localStorage.getItem("quizUser");
  let savedPass = localStorage.getItem("quizPass");

  if (user === savedUser && pass === savedPass) {
    alert("Login Successful!");

    // 👉 Quiz page open
    window.location.href = "quiz.html";

  } else {
    alert("Wrong Username or Password");
  }
}