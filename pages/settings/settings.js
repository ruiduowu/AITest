const app = getApp()

const ALL_CATEGORIES = ['动物', '影视', '成语', '食物', '明星']
const TIME_OPTIONS = [30, 60, 90, 120]

Page({
  data: {
    statusBarHeight: 20,
    timeOptions: [],    // [{value, active}]
    categoryList: [],   // [{name, active}]
    wordCount: 10,
    canStart: true,
  },

  onLoad() {
    const config = app.globalData.gameConfig
    const selectedCats = config.categories

    const timeOptions = TIME_OPTIONS.map(v => ({
      value: v,
      active: v === config.timeLimit,
    }))

    const categoryList = ALL_CATEGORIES.map(name => ({
      name: name,
      active: selectedCats.indexOf(name) >= 0,
    }))

    this.setData({
      statusBarHeight: app.globalData.statusBarHeight,
      timeOptions: timeOptions,
      categoryList: categoryList,
      wordCount: config.wordCount,
      canStart: selectedCats.length > 0,
    })
  },

  goBack() {
    wx.navigateBack()
  },

  selectTime(e) {
    const idx = e.currentTarget.dataset.idx
    const timeOptions = this.data.timeOptions.map(function(item, i) {
      return { value: item.value, active: i === idx }
    })
    this.setData({ timeOptions: timeOptions })
  },

  toggleCategory(e) {
    const idx = e.currentTarget.dataset.idx
    const categoryList = this.data.categoryList.map(function(item, i) {
      if (i === idx) {
        return { name: item.name, active: !item.active }
      }
      return item
    })
    const canStart = categoryList.some(function(item) { return item.active })
    this.setData({ categoryList: categoryList, canStart: canStart })
  },

  decCount() {
    const count = this.data.wordCount > 5 ? this.data.wordCount - 1 : 5
    this.setData({ wordCount: count })
  },

  incCount() {
    const count = this.data.wordCount < 20 ? this.data.wordCount + 1 : 20
    this.setData({ wordCount: count })
  },

  startGame() {
    if (!this.data.canStart) return

    const selectedTime = this.data.timeOptions.filter(function(item) {
      return item.active
    })[0]
    const selectedCats = this.data.categoryList
      .filter(function(item) { return item.active })
      .map(function(item) { return item.name })

    app.globalData.gameConfig = {
      timeLimit: selectedTime ? selectedTime.value : 60,
      categories: selectedCats,
      wordCount: this.data.wordCount,
    }

    wx.navigateTo({ url: '/pages/ready/ready' })
  },
})
