import { defineStore } from 'pinia'
import { generateQuestions } from '../utils/questionUtil'

// Pinia状态管理：管理验证相关的状态

export const useVerificationStore = defineStore('verification', {
  state: () => ({
    questions: [], // 题目列表
    currentIndex: 0, // 当前题目索引
    userAnswers: [], // 用户答案列表
    isVerified: false, // 是否验证成功
    isVerificationComplete: false // 验证是否完成
  }),

  getters: {
    // 当前题目
    currentQuestion(state) {
      return state.questions[state.currentIndex] || null
    },

    // 题目总数
    totalQuestions(state) {
      return state.questions.length
    },

    // 是否所有题目都已答完
    isAllAnswered(state) {
      return state.userAnswers.length === state.questions.length
    },

    // 答题进度
    progress(state) {
      return `${state.currentIndex + 1}/${state.totalQuestions}`
    },

    // 验证结果
    verificationResult(state) {
      if (state.userAnswers.length !== state.questions.length) {
        return null
      }

      // 计算正确答案数量
      const correctCount = state.userAnswers.reduce((count, answer, index) => {
        return answer === state.questions[index].answer ? count + 1 : count
      }, 0)

      // 判断是否全部正确
      return correctCount === state.questions.length
    }
  },

  actions: {
    /**
     * 初始化题目
     * @param {string} type 验证类型: 'full' | 'simple'
     */
    initQuestions(type) {
      this.questions = generateQuestions(type)
      this.currentIndex = 0
      this.userAnswers = []
      this.isVerified = false
      this.isVerificationComplete = false
    },

    /**
     * 设置用户答案
     * @param {string} answer 用户答案
     */
    setUserAnswer(answer) {
      // 确保userAnswers数组长度与当前索引匹配
      while (this.userAnswers.length <= this.currentIndex) {
        this.userAnswers.push('')
      }
      
      // 设置当前题目的答案
      this.userAnswers[this.currentIndex] = answer
    },

    /**
     * 进入下一题
     */
    nextQuestion() {
      if (this.currentIndex < this.questions.length - 1) {
        this.currentIndex++
        return true
      }
      return false
    },

    /**
     * 完成验证
     */
    completeVerification() {
      this.isVerificationComplete = true
      this.isVerified = this.verificationResult
    },

    /**
     * 重置验证状态
     */
    resetVerification() {
      this.questions = []
      this.currentIndex = 0
      this.userAnswers = []
      this.isVerified = false
      this.isVerificationComplete = false
    }
  }
})