const app = getApp()

Page({
  data: {
    statusBarHeight: 20,
    words: [],
    wordIndex: 0,
    totalWords: 0,
    currentWord: '',
    currentCategory: '',
    timeLeft: 60,
    correctCount: 0,
    skipCount: 0,
    feedback: '', // 'correct' | 'skip' | ''
  },

  // 不进入 setData，减少渲染开销
  _timer: null,
  _feedbackTimer: null,
  _correctWords: [],

  onLoad() {
    const config = app.globalData.gameConfig
    this.setData({
      statusBarHeight: app.globalData.statusBarHeight,
      timeLeft: config.timeLimit,
    })
    this._initWords()
    this._startTimer()
  },

  onUnload() {
    this._clearTimers()
  },

  _initWords() {
    const config = app.globalData.gameConfig
    const bank = app.globalData.wordBank
    let pool = []

    config.categories.forEach(cat => {
      const items = (bank[cat] || []).map(w => ({ word: w, category: cat }))
      pool = pool.concat(items)
    })

    // Fisher-Yates 洗牌
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]]
    }

    const words = pool.slice(0, config.wordCount)
    this.setData({
      words,
      totalWords: words.length,
      currentWord: words[0] ? words[0].word : '',
      currentCategory: words[0] ? words[0].category : '',
      wordIndex: 0,
    })
  },

  _startTimer() {
    this._timer = setInterval(() => {
      const t = this.data.timeLeft - 1
      if (t <= 0) {
        this.setData({ timeLeft: 0 })
        this._endGame()
      } else {
        this.setData({ timeLeft: t })
      }
    }, 1000)
  },

  _clearTimers() {
    if (this._timer) { clearInterval(this._timer); this._timer = null }
    if (this._feedbackTimer) { clearTimeout(this._feedbackTimer); this._feedbackTimer = null }
  },

  onCorrect() {
    if (this.data.feedback) return
    this._correctWords.push({
      word: this.data.currentWord,
      category: this.data.currentCategory,
    })
    this.setData({
      correctCount: this.data.correctCount + 1,
      feedback: 'correct',
    })
    this._feedbackTimer = setTimeout(() => {
      this.setData({ feedback: '' })
      this._nextWord()
    }, 400)
  },

  onSkip() {
    if (this.data.feedback) return
    this.setData({
      skipCount: this.data.skipCount + 1,
      feedback: 'skip',
    })
    this._feedbackTimer = setTimeout(() => {
      this.setData({ feedback: '' })
      this._nextWord()
    }, 400)
  },

  _nextWord() {
    const next = this.data.wordIndex + 1
    if (next >= this.data.words.length) {
      this._endGame()
      return
    }
    const w = this.data.words[next]
    this.setData({
      wordIndex: next,
      currentWord: w.word,
      currentCategory: w.category,
    })
  },

  _endGame() {
    this._clearTimers()
    const config = app.globalData.gameConfig
    app.globalData.gameResult = {
      correct: this.data.correctCount,
      skipped: this.data.skipCount,
      timeUsed: config.timeLimit - this.data.timeLeft,
      correctWords: this._correctWords,
    }
    wx.redirectTo({ url: '/pages/result/result' })
  },
})
