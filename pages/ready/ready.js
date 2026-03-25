Page({
  data: {
    countText: '3',
    isGo: false,
  },

  _timer: null,

  onLoad() {
    this.startCountdown()
  },

  onUnload() {
    if (this._timer) clearInterval(this._timer)
  },

  startCountdown() {
    let count = 3
    this.setData({ countText: '3', isGo: false })

    this._timer = setInterval(() => {
      count--
      if (count > 0) {
        this.setData({ countText: String(count), isGo: false })
      } else if (count === 0) {
        clearInterval(this._timer)
        this.setData({ countText: 'GO！', isGo: true })
        setTimeout(() => {
          wx.redirectTo({ url: '/pages/gameplay/gameplay' })
        }, 900)
      }
    }, 1000)
  },
})
