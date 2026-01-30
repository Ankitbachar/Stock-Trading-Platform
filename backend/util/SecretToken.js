require("dotenv").config();
const jwt = require("jsonwebtoken");

if (!process.env.TOKEN_KEY) {
  console.error('Missing TOKEN_KEY in .env — createSecretToken requires a secret.');
}

module.exports.createSecretToken = (id) => {
  if (!process.env.TOKEN_KEY) {
    throw new Error('TOKEN_KEY is not set in environment. Set TOKEN_KEY in .env before creating tokens.');
  }
  return jwt.sign({ id }, process.env.TOKEN_KEY, {
    expiresIn: 3 * 24 * 60 * 60,
  });
};