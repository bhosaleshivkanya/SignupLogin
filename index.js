function signup(userName) {
  let userNames = ["ram", "shyam", "sita", "gita"];

  if (userNames.includes(userName)) {
    return "User Already Registered, Please Login";
  } else {
    userNames.push(userName);
    return "Signup Successful, Please Login";
  }
}

module.exports = signup;