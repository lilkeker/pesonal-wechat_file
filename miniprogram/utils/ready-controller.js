function createReadyController() {
  let isReady = false;
  let isFailed = false;
  let resolvedValue = null;
  let rejectedError = null;
  let waitingResolvers = [];
  let waitingRejectors = [];

  function wait() {
    if (isReady) {
      return Promise.resolve(resolvedValue);
    }

    if (isFailed) {
      return Promise.reject(rejectedError);
    }

    return new Promise((resolve, reject) => {
      waitingResolvers.push(resolve);
      waitingRejectors.push(reject);
    });
  }

  function markReady(value) {
    if (isReady || isFailed) {
      resolvedValue = value;
      return;
    }

    isReady = true;
    resolvedValue = value;
    waitingResolvers.forEach((resolve) => resolve(value));
    waitingResolvers = [];
    waitingRejectors = [];
  }

  function markFailed(error) {
    if (isReady || isFailed) {
      rejectedError = error;
      return;
    }

    isFailed = true;
    rejectedError = error;
    waitingRejectors.forEach((reject) => reject(error));
    waitingResolvers = [];
    waitingRejectors = [];
  }

  return {
    wait,
    markReady,
    markFailed,
  };
}

module.exports = {
  createReadyController,
};
