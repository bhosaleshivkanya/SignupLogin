function signup(userName) {
  let userNames = ["ram", "shyam", "sita", "gita"];

  if (userNames.includes(userName)) {
    return "User Already Registered, Please Login";
  } else {
    userNames.push(userName);
    return "Signup Successful, Please Login";
  }
}

module.exports = signup;function login(userName, password) {
  let userNames = ["ram", "shyam", "sita", "gita"];
  let correctPassword = "Emp@123";

  if (!userNames.includes(userName)) {
    return "User Not Found, Please Signup";
  }

  if (password === correctPassword) {
    return "Login Successful";
  } else {
    return "Wrong Password";
  }
}

module.exports = { signup, login };
git add index.js
git commit -m "Add login function"

git commit -m "Add login function"
