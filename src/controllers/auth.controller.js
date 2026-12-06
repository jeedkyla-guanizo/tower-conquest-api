const authService = require('../services/auth.service');
const jwt = require('jsonwebtoken');

async function register(req, res, next) {
  try {
    const result = await authService.register(req.body);

    res.status(201).json({
      user: result.user,
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const result = await authService.login(req.body);
    const decodedToken = jwt.decode(result.token);

    res.status(200).json({
      token: result.token,
      token_type: 'Bearer',
      expires_in: decodedToken.exp - decodedToken.iat,
      user: result.user,
    });
  } catch (error) {
    next(error);
  }
}

async function me(req, res, next) {
  try {
    const user = authService.getMe(req.account);

    res.status(200).json({
      user,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { register, login, me };

