<template>
  <div class="verification-page">
    <div class="verification-container">
      <!-- 禁止访问提示 -->
      <div v-if="forbidden" class="forbidden-message">
        <div class="logo-area">
          <div class="logo">安全验证</div>
        </div>
        <div class="content-area">
          <h2>您已验证失败</h2>
          <p class="description">{{ Math.ceil(remainingTime) }}秒内禁止访问</p>
          <p class="hint">请稍后再试</p>
        </div>
      </div>

      <!-- 验证成功提示 -->
      <div v-else-if="store.isVerificationComplete && store.isVerified" class="success-message">
        <div class="logo-area">
          <div class="logo">安全验证</div>
        </div>
        <div class="content-area">
          <h2>验证通过</h2>
          <p class="description">正在安全跳转至系统主页，{{ countdown }}秒后生效</p>
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: (1 - countdown/3) * 100 + '%' }"></div>
          </div>
        </div>
      </div>

      <!-- 验证失败提示 -->
      <div v-else-if="store.isVerificationComplete && !store.isVerified" class="fail-message">
        <div class="logo-area">
          <div class="logo">安全验证</div>
        </div>
        <div class="content-area">
          <h2>验证失败</h2>
          <p class="description">{{ failCountdown > 0 ? failCountdown + '秒后跳转到百度' : '正在跳转到百度...' }}</p>
          <el-button @click="resetVerification" type="primary" class="retry-button">重新验证</el-button>
        </div>
      </div>

      <!-- 答题区域 -->
      <div v-else-if="!forbidden && !store.isVerificationComplete" class="verification-content">
        <div class="logo-area">
          <div class="logo">安全验证</div>
        </div>
        <div class="content-area">
          <!-- 进度显示 -->
          <div class="progress-info">
            <span class="progress-text">第{{ store.progress }}题</span>
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: ((store.currentIndex + 1) / store.totalQuestions) * 100 + '%' }"></div>
            </div>
          </div>

          <!-- 题目组件 -->
          <div class="question-wrapper">
            <Question
              v-if="store.currentQuestion"
              :question="store.currentQuestion"
              v-model="currentAnswer"
              @submit="handleAnswerSubmit"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useVerificationStore } from '../store/verificationStore'
import { getVerifyStatus } from '../utils/cookie'
import Question from '../components/Question.vue'
import { ElMessage, ElButton } from 'element-plus'

// 初始化
const store = useVerificationStore()

// 响应式数据
const currentAnswer = ref('')
const forbidden = ref(false)
const remainingTime = ref(0)
const countdown = ref(0)
const failCountdown = ref(2) // 添加失败跳转倒计时

// 初始化验证状态
onMounted(() => {
  checkVerificationStatus()
})

// 检查验证状态
const checkVerificationStatus = () => {
  const status = getVerifyStatus()
  
  switch (status.status) {
    case 'success':
      // 验证成功状态，进行简化验证
      store.initQuestions('simple')
      break
    case 'forbidden':
      // 禁止访问状态
      forbidden.value = true
      remainingTime.value = status.remainingTime
      
      // 倒计时更新
      const timer = setInterval(() => {
        remainingTime.value -= 1
        if (remainingTime.value <= 0) {
          forbidden.value = false
          store.initQuestions('full')
          clearInterval(timer)
        }
      }, 1000)
      break
    case 'none':
    default:
      // 无状态，进行完整验证
      store.initQuestions('full')
      break
  }
}

// 处理答案提交
const handleAnswerSubmit = (answer) => {
  // 保存用户答案
  store.setUserAnswer(answer)
  
  // 验证答案正确性
  const isCorrect = answer === store.currentQuestion.answer
  
  // 显示提示信息
  if (isCorrect) {
    ElMessage.success('答案正确')
  } else {
    ElMessage.error('答案错误')
  }
  
  // 如果还有下一题，进入下一题；否则完成验证
  if (!store.nextQuestion()) {
    // 完成验证
    store.completeVerification()
    
    // 根据验证结果处理
    if (store.isVerified) {
      // 验证成功
      ElMessage.success('验证通过')
      
      // 设置成功Cookie
      import('../utils/cookie').then(({ setVerifySuccess }) => {
        setVerifySuccess()
      })
      
      // 倒计时跳转到helloworld页面
      countdown.value = 1
      const timer = setInterval(() => {
        countdown.value--
        if (countdown.value <= 0) {
          clearInterval(timer)
          // 跳转到helloworld页面
          window.location.href = '/helloworld.html'
        }
      }, 1000)
    } else {
      // 验证失败
      ElMessage.error('验证失败，请2分钟后重试')
      
      // 设置失败Cookie
      import('../utils/cookie').then(({ setVerifyFail }) => {
        setVerifyFail()
      })
      
      // 2秒后跳转到百度
      failCountdown.value = 2
      const failTimer = setInterval(() => {
        failCountdown.value--
        if (failCountdown.value <= 0) {
          clearInterval(failTimer)
          // 跳转到百度
          window.location.href = 'https://www.baidu.com'
        }
      }, 1000)
    }
  } else {
    // 重置当前答案
    currentAnswer.value = ''
  }
}

// 重置验证
const resetVerification = () => {
  store.resetVerification()
  forbidden.value = false
  checkVerificationStatus()
}
</script>

<style scoped lang="scss">
.verification-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20px;
  font-family: 'Roboto', 'Helvetica', 'Arial', sans-serif;
}

.verification-container {
  width: 100%;
  max-width: 500px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 0;
  overflow: hidden;
}

.logo-area {
  background-color: #4285f4;
  padding: 20px;
  text-align: center;
}

.logo {
  color: white;
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.5px;
}

.content-area {
  padding: 30px;
  text-align: center;
}

.content-area h2 {
  margin: 0 0 15px 0;
  color: #202124;
  font-size: 22px;
  font-weight: 400;
}

.description {
  color: #5f6368;
  font-size: 16px;
  margin: 0 0 20px 0;
}

.hint {
  color: #9aa0a6;
  font-size: 14px;
  margin: 0;
}

.progress-info {
  margin-bottom: 30px;
}

.progress-text {
  display: block;
  color: #5f6368;
  font-size: 14px;
  margin-bottom: 10px;
}

.progress-bar {
  height: 4px;
  background-color: #dadce0;
  border-radius: 2px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background-color: #4285f4;
  transition: width 0.3s ease;
}

.question-wrapper {
  margin-top: 20px;
}

.retry-button {
  background-color: #4285f4;
  border-color: #4285f4;
  padding: 12px 24px;
  font-size: 14px;
  border-radius: 4px;
  
  &:hover {
    background-color: #3367d6;
    border-color: #3367d6;
  }
}

.forbidden-message, .success-message, .fail-message, .verification-content {
  .content-area {
    padding: 40px 30px;
  }
}

@media (max-width: 600px) {
  .verification-container {
    border-radius: 0;
    box-shadow: none;
    height: 100vh;
    max-width: none;
  }
  
  .verification-page {
    padding: 0;
  }
}
</style>