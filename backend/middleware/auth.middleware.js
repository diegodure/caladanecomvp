const jwt = require('jsonwebtoken');
const config = require('../config');

function ensureWebToken(req, res, next) {
  req.user_id = 2; 
  req.address = '0xc815f5BD7E6D25A897E8680e5929510666dA173a';
  
  next();
}

function ensureWebTokenForAdmin(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) {
    return res.sendStatus(403);
  }
  jwt.verify(token, config.JWT_SECRET_KEY, async function (err, _data) {
    if (err) {
      return res.sendStatus(403);
    }
    try {
      const decoded = await jwt.decode(token, { complete: true, json: true });
      req.user = decoded['payload'];
      if (req.user.role != 'cpadmin') {
        return res.sendStatus(403);
      }
      return next();
    } catch (_e) {
      return res.sendStatus(403);
    }
  });
}

module.exports = { ensureWebToken, ensureWebTokenForAdmin };


