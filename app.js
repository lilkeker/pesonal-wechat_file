const { login } = require('./miniprogram/services/auth');
const { createReadyController } = require('./miniprogram/utils/ready-controller');

const readyController = createReadyController();

App({
  globalData: {
    user: null,
    ready: false,
    bootError: null,
  },

  whenReady() {
    return readyController.wait();
  },

  async onLaunch() {
    if (!wx.cloud) {
      const error = new Error('当前基础库不支持云能力');
      console.error(error.message);
      this.globalData.bootError = error.message;
      readyController.markFailed(error);
      return;
    }

    wx.cloud.init({ traceUser: true });

    try {
      const user = await login();
      this.globalData.user = user;
      this.globalData.ready = true;
      readyController.markReady(user);
    } catch (error) {
      console.error('登录失败', error);
      this.globalData.bootError = '云开发初始化失败，请检查 AppID、云环境和云函数部署';
      readyController.markFailed(error);
    }
  },
});
