function callCloud(functionName, data = {}) {
  return wx.cloud.callFunction({
    name: functionName,
    data,
  }).then((response) => response.result);
}

module.exports = {
  callCloud,
};

