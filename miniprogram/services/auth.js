const { callCloud } = require('./cloud');

function login() {
  return callCloud('login');
}

module.exports = {
  login,
};

