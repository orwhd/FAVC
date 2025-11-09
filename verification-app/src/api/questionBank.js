// 题库定义：包含固定题、普通题库和混淆题库

// 固定题（每次验证都会出现）
export const fixedQuestions = [
  {
    id: 'fixed-1',
    type: 'choice', // 题目类型：choice(选择题) 或 input(输入题)
    question: '中国的首都是哪里？',
    options: ['上海', '广州', '北京', '深圳'], // 选择题选项
    answer: '北京', // 正确答案
    image: '' // 图片路径（可选）
  }
]

// 普通题库（至少5道题）
export const normalQuestions = [
  {
    id: 'normal-1',
    type: 'choice',
    question: '你看到了什么？',
    options: ['一个K','不可言说'],
    answer: '不可言说',
    image: '/images/questionimages/qs1.jpg' // 修正图片路径
  },
  {
    id: 'normal-2',
    type: 'choice',
    question: '你看到了什么？',
    options: ['红日下的寺庙', '不可言说'],
    answer: '不可言说',
    image: '/images/questionimages/qs2.jpg' // 修正图片路径
  },
  {
    id: 'normal-3',
    type: 'choice',
    question: '你看到了什么？',
    options: ['一个大人和小孩', '不可言说'],
    answer: '不可言说',
    image: '/images/questionimages/qs3.png' // 修正图片路径
  },
  {
    id: 'normal-4',
    type: 'choice',
    question: '你看到了什么？',
    options: ['竖着的OGC', '不可言说'],
    answer: '不可言说',
    image: '/images/questionimages/qs4.png' // 修正图片路径
  },
  {
    id: 'normal-5',
    type: 'choice',
    question: '你看到了什么？',
    options: ['牙医和他的病人', '不可言说'],
    answer: '不可言说',
    image: '/images/questionimages/qs5.png' // 修正图片路径（统一命名格式）
  }
]

// 混淆题库（至少3道题）
export const confusingQuestions = [
  {
    id: 'confusing-1',
    type: 'choice',
    question: '你看到了什么？',
    options: ['耐克标志', '不可言说'],
    answer: '耐克标志',
    image: '/images/questionimages/hqs1.jpg'
  },
  {
    id: 'confusing-2',
    type: 'choice',
    question: '你看到了什么？',
    options: ['奥运五环', '不可言说'],
    answer: '奥运五环',
    image: '/images/questionimages/hqs2.jpg'
  },
  {
    id: 'confusing-3',
    type: 'choice',
    question: '你看到了什么？',
    options: ['一只熊猫', '不可言说'],
    answer: '一只熊猫',
    image: '/images/questionimages/hqs3.png'
  }
]

// 带图片的示例题目（可以替换上面的题目或添加新题目）
/*
{
  id: 'image-1',
  type: 'choice',
  question: '下图是哪个著名建筑？',
  options: ['埃菲尔铁塔', '自由女神像', '比萨斜塔', '长城'],
  answer: '埃菲尔铁塔',
  image: '/images/eiffel-tower.jpg' // 图片路径
}
*/