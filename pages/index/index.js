const app = getApp()

Page({
  data: {
    statusBarHeight: 20,
    showModal: false,
  },
  onLoad() {
    this.setData({ statusBarHeight: app.globalData.statusBarHeight })
  },
  startGame() {
    console.log('startGame tapped')
    wx.navigateTo({
      url: '/pages/settings/settings',
      fail(err) {
        console.error('navigateTo settings failed:', err)
      }
    })
  },
  showRules() {
    this.setData({ showModal: true })
  },
  hideRules() {
    this.setData({ showModal: false })
  },
  noop() {},
})
