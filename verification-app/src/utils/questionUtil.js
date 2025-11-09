import { fixedQuestions, normalQuestions, confusingQuestions } from '../api/questionBank'

// 题目生成工具：根据验证类型生成题目列表

// 从localStorage获取用户已抽取的题目ID
function getUsedQuestionIds(type) {
  const key = `usedQuestionIds_${type}`;
  const savedIds = localStorage.getItem(key);
  return savedIds ? JSON.parse(savedIds) : [];
}

// 保存用户已抽取的题目ID到localStorage
function saveUsedQuestionIds(type, ids) {
  const key = `usedQuestionIds_${type}`;
  localStorage.setItem(key, JSON.stringify(ids));
}

// 重置用户已抽取的题目ID
function resetUsedQuestionIds(type) {
  const key = `usedQuestionIds_${type}`;
  localStorage.removeItem(key);
}

// 伪随机获取题目（避免重复）
function getRandomQuestion(questionBank, type) {
  // 获取用户已抽取的题目ID
  let usedIds = getUsedQuestionIds(type);
  
  // 如果所有题目都已使用过，则重置记录
  if (usedIds.length >= questionBank.length) {
    usedIds = [];
    resetUsedQuestionIds(type);
  }
  
  // 过滤出未使用过的题目
  const availableQuestions = questionBank.filter(q => !usedIds.includes(q.id));
  
  // 如果没有可用题目（理论上不应该发生），则从所有题目中随机选择
  const targetQuestions = availableQuestions.length > 0 ? availableQuestions : questionBank;
  
  // 生成随机索引
  const randomIndex = Math.floor(Math.random() * targetQuestions.length);
  const selectedQuestion = targetQuestions[randomIndex];
  
  // 记录该题目ID已被使用
  usedIds.push(selectedQuestion.id);
  saveUsedQuestionIds(type, usedIds);
  
  // 深拷贝题目对象，避免修改原题库
  return JSON.parse(JSON.stringify(selectedQuestion));
}

/**
 * 生成题目列表
 * @param {string} type 验证类型: 'full'(完整验证4题) | 'simple'(简化验证2题)
 * @returns {Array} 题目列表
 */
export function generateQuestions(type) {
  // 初始化题目列表，第一题始终是固定题
  const questions = [...fixedQuestions]

  if (type === 'full') {
    // 完整验证：1道固定题 + 3道随机题（其中必有1道混淆题）
    
    // 添加1道混淆题
    const confusingQuestion = getRandomQuestion(confusingQuestions, 'confusing');
    questions.push(confusingQuestion);
    
    // 添加2道普通题
    for (let i = 0; i < 2; i++) {
      const normalQuestion = getRandomQuestion(normalQuestions, 'normal');
      questions.push(normalQuestion);
    }
  } else if (type === 'simple') {
    // 简化验证：1道固定题 + 1道随机题（普通题或混淆题）
    
    // 随机决定是普通题还是混淆题
    const isNormal = Math.random() > 0.5
    if (isNormal) {
      const normalQuestion = getRandomQuestion(normalQuestions, 'normal');
      questions.push(normalQuestion);
    } else {
      const confusingQuestion = getRandomQuestion(confusingQuestions, 'confusing');
      questions.push(confusingQuestion);
    }
  }

  return questions
}