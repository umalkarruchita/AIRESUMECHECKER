const jwt = require('jsonwebtoken');
const env = require('../config/env');

function signToken(payload) {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '1h' });
}

function verifyToken(token) {
  return jwt.verify(token, env.JWT_SECRET);
}

const cookieOptions = {
  httpOnly: true,
  secure: env.isProd,
  sameSite: env.isProd ? "none" : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000
  path: "/",
};

module.exports = { signToken, verifyToken, cookieOptions };