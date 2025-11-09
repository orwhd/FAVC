<template>
  <div class="question-container">
    <!-- 题目内容 -->
    <h3 class="question-text">{{ question.question }}</h3>
    
    <!-- 题目图片 -->
    <div v-if="question.image" class="question-image">
      <img :src="question.image" :alt="question.question" class="question-img" />
    </div>
    
    <!-- 选择题 -->
    <div v-if="question.type === 'choice'" class="choice-options">
      <div 
        v-for="(option, index) in question.options" 
        :key="index"
        class="choice-item"
        :class="{ selected: selectedAnswer === option }"
        @click="selectOption(option)"
      >
        <div class="choice-radio">
          <div class="choice-radio-inner" v-if="selectedAnswer === option"></div>
        </div>
        <div class="choice-label">{{ option }}</div>
      </div>
    </div>
    
    <!-- 输入题 -->
    <div v-else-if="question.type === 'input'" class="input-area">
      <input 
        v-model="selectedAnswer" 
        placeholder="请输入答案"
        class="answer-input"
        @keyup.enter="submitAnswer"
      />
    </div>
    
    <!-- 提交按钮 -->
    <div class="submit-area">
      <button 
        @click="submitAnswer"
        :disabled="!selectedAnswer"
        class="submit-button"
        :class="{ active: selectedAnswer }"
      >
        验证
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

// 定义组件属性
const props = defineProps({
  question: {
    type: Object,
    required: true
  },
  modelValue: {
    type: String,
    default: ''
  }
})

// 定义事件
const emit = defineEmits(['update:modelValue', 'submit'])

// 选择的答案
const selectedAnswer = ref(props.modelValue)

// 监听输入值变化
watch(selectedAnswer, (newValue) => {
  emit('update:modelValue', newValue)
})

// 监听题目变化，重置答案
watch(() => props.question, () => {
  selectedAnswer.value = props.modelValue
})

// 选择选项
const selectOption = (option) => {
  selectedAnswer.value = option
}

// 提交答案
const submitAnswer = () => {
  if (selectedAnswer.value) {
    emit('submit', selectedAnswer.value)
  }
}
</script>

<style scoped lang="scss">
.question-container {
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background-color: #fff;
}

.question-text {
  margin-top: 0;
  margin-bottom: 20px;
  color: #202124;
  font-size: 18px;
  font-weight: 400;
  line-height: 1.4;
}

.question-image {
  text-align: center;
  margin-bottom: 20px;
}

.question-img {
  max-width: 100%;
  max-height: 300px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.choice-options {
  margin-bottom: 20px;
}

.choice-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  margin-bottom: 10px;
  border: 1px solid #dadce0;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: #4285f4;
    box-shadow: 0 1px 2px rgba(66, 133, 244, 0.2);
  }
  
  &.selected {
    border-color: #4285f4;
    background-color: #e8f0fe;
  }
  
  &:last-child {
    margin-bottom: 0;
  }
}

.choice-radio {
  width: 18px;
  height: 18px;
  border: 2px solid #5f6368;
  border-radius: 50%;
  margin-right: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  
  .choice-radio-inner {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #4285f4;
  }
  
  .choice-item.selected & {
    border-color: #4285f4;
  }
}

.choice-label {
  color: #3c4043;
  font-size: 16px;
  flex-grow: 1;
}

.input-area {
  margin-bottom: 20px;
}

.answer-input {
  width: 100%;
  padding: 12px 16px;
  font-size: 16px;
  border: 1px solid #dadce0;
  border-radius: 4px;
  outline: none;
  
  &:focus {
    border-color: #4285f4;
    box-shadow: 0 1px 2px rgba(66, 133, 244, 0.2);
  }
  
  &::placeholder {
    color: #9aa0a6;
  }
}

.submit-area {
  text-align: center;
  margin-top: 10px;
}

.submit-button {
  padding: 12px 30px;
  font-size: 14px;
  font-weight: 500;
  color: #3c4043;
  background-color: #f8f9fa;
  border: 1px solid #f1f3f4;
  border-radius: 4px;
  cursor: not-allowed;
  transition: all 0.2s ease;
  
  &.active {
    background-color: #4285f4;
    color: white;
    border-color: #4285f4;
    cursor: pointer;
    
    &:hover {
      background-color: #3367d6;
      border-color: #3367d6;
      box-shadow: 0 1px 2px rgba(66, 133, 244, 0.2);
    }
  }
}
</style>