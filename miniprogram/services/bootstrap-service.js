const { callCloud } = require('./cloud');

function bootstrapDefaults() {
  return callCloud('bootstrap-taxonomies', {});
}

module.exports = {
  bootstrapDefaults,
};

