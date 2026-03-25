const app = getApp()

Page({
  data: {
    statusBarHeight: 20,
    result: {
      correct: 0,
      skipped: 0,
      timeUsed: 0,
      correctWords: [],
    },
  },

  onLoad() {
    const result = app.globalData.gameResult || {
      correct: 0,
      skipped: 0,
      timeUsed: 0,
      correctWords: [],
    }
    this.setData({
      statusBarHeight: app.globalData.statusBarHeight,
      result,
    })
  },

  playAgain() {
    wx.redirectTo({ url: '/pages/ready/ready' })
  },

  goSettings() {
    wx.redirectTo({ url: '/pages/settings/settings' })
  },

  goHome() {
    wx.reLaunch({ url: '/pages/index/index' })
  },
})
