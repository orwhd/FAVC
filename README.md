# 答题验证网页项目

本项目是一个基于 Vue 3 + Vite + Pinia + js-cookie 技术栈实现的答题验证网页，用于用户访问系统前的身份验证。

## 项目结构

```
verification-app/
├── src/
│   ├── views/
│   │   └── VerificationPage.vue         # 验证主页面（控制流程、Cookie 判断、进度管理）
│   ├── components/
│   │   └── Question.vue                 # 单题渲染组件（接收题目数据、处理答案输入 / 提交）
│   ├── store/
│   │   └── verificationStore.js         # Pinia 状态（题目列表、当前题索引、用户答案、成功 / 失败状态）
│   ├── api/
│   │   └── questionBank.js              # 题库定义（固定题、普通题库、混淆题库）
│   ├── utils/
│   │   ├── cookie.js                    # Cookie 工具（封装 setSuccess、setFail、getVerifyStatus 等方法）
│   │   └── questionUtil.js              # 题目生成工具（generateQuestions (type)：type 为 "full"/"simple"）
│   ├── assets/styles/
│   │   └── verification.scss            # 全局验证页面样式
│   ├── App.vue                          # 根组件（挂载 VerificationPage）
│   └── main.js                          # 入口文件（初始化 Vue、Pinia、js-cookie、Element Plus）
├── public/
│   ├── helloworld.html                  # 验证成功后跳转的目标页面
│   └── images/
│       └── questionimages/              # 题目图片资源目录
├── package.json                         # 项目配置和依赖声明
└── README.md                            # 项目说明文档
```

## 技术栈

- 核心框架：Vue 3 (Composition API)
- 状态管理：Pinia
- Cookie操作：js-cookie
- 构建工具：Vite
- UI组件：Element Plus
- 样式：Sass

## 功能说明

### 验证流程

1. 页面加载时检查 Cookie 状态：
   - 若存在有效的 "verifySuccess" Cookie，则显示简化验证（2题）
   - 若存在 "verifyFailTime" 且在2分钟内，则显示禁止访问提示
   - 否则显示完整验证（4题）

2. 题目规则：
   - 完整验证：1道固定题 + 3道随机题（其中必有1道混淆题）
   - 简化验证：1道固定题 + 1道随机题（普通题或混淆题）
   - 使用伪随机抽取机制结合localStorage存储已抽取题目ID，确保同一用户两次访问抽到不同的题目

3. 答题过程：
   - 同一时间只显示一道题
   - 用户提交答案后实时校验正确性
   - 全部答完后判断验证结果（必须100%正确才算通过）

### Cookie 管理

- 验证成功：设置 "verifySuccess" Cookie，有效期7天
- 验证失败：设置 "verifyFailTime" Cookie，有效期2分钟

## 依赖列表

项目所需的全部依赖都已在 [verification-app/package.json](file://c%3A/Users/li/Desktop/try1/verification-app/package.json) 中声明：

```json
"dependencies": {
  "element-plus": "^2.11.4",
  "js-cookie": "^3.0.5",
  "pinia": "^3.0.3",
  "sass": "^1.93.2",
  "vue": "^3.5.22"
},
"devDependencies": {
  "@vitejs/plugin-vue": "^6.0.1",
  "vite": "^7.1.7"
}
```

根目录下的 [depend.txt](file://c%3A/Users/li/Desktop/try1/depend.txt) 文件提供了相同的信息，方便查看项目依赖。

## 使用方法

### 1. 安装依赖

由于网络问题，使用 cnpm 而不是 npm：

```bash
# 进入项目目录
cd verification-app

# 方法一：自动安装package.json中声明的所有依赖（推荐）
cnpm install

# 方法二：手动安装depend.txt中列出的依赖
cnpm install element-plus@^2.11.4 js-cookie@^3.0.5 pinia@^3.0.3 sass@^1.93.2 vue@^3.5.22 @vitejs/plugin-vue@^6.0.1 vite@^7.1.7
```

### 2. 启动开发服务器

```bash
# 在 verification-app 目录下运行
cnpm run dev
```

### 3. 构建生产版本

```bash
# 在 verification-app 目录下运行
cnpm run build
```

## 自定义配置

### 扩展题库

编辑 [verification-app/src/api/questionBank.js](file://c%3A/Users/li/Desktop/try1/verification-app/src/api/questionBank.js) 文件，向对应题库数组中添加新题目：

- `fixedQuestions`：固定题库（每次验证都会出现）
- `normalQuestions`：普通题库
- `confusingQuestions`：混淆题库

#### 添加带图片的题目

要添加带图片的题目，可以在题库中添加 `image` 字段：

```javascript
{
  id: 'image-1',
  type: 'choice',
  question: '下图是哪个著名建筑？',
  options: ['埃菲尔铁塔', '自由女神像', '比萨斜塔', '长城'],
  answer: '埃菲尔铁塔',
  image: '/images/questionimages/qs1.jpg' // 图片路径
}
```

图片路径应该使用相对于 `public` 目录的绝对路径：
1. 图片应放在 `public/images/questionimages/` 目录下
2. 路径格式为 `/images/questionimages/filename.ext`

### 修改 Cookie 过期时间

编辑 [verification-app/src/utils/cookie.js](file://c%3A/Users/li/Desktop/try1/verification-app/src/utils/cookie.js) 文件，修改对应函数中的 `expires` 参数：

- `setVerifySuccess()`：验证成功 Cookie 的过期时间（默认7天）
- `setVerifyFail()`：验证失败 Cookie 的过期时间（默认2分钟）

### 修改跳转路径

编辑 [verification-app/src/views/VerificationPage.vue](file://c%3A/Users/li/Desktop/try1/verification-app/src/views/VerificationPage.vue) 文件，修改验证成功后的跳转路径：

```javascript
// 模拟跳转到主页
window.location.href = '/helloworld.html'
```

## 测试场景

1. **首次验证**：
   - 清除所有 Cookie 后访问
   - 需要完成 4 题验证（1道固定题 + 3道随机题）

2. **成功后简化验证**：
   - 验证成功后刷新页面
   - 只需完成 2 题验证（1道固定题 + 1道随机题）

3. **失败后拒访**：
   - 验证失败后立即刷新页面
   - 显示 "2分钟内禁止访问" 提示

## 样式定制

全局样式定义在 [verification-app/src/assets/styles/verification.scss](file://c%3A/Users/li/Desktop/try1/verification-app/src/assets/styles/verification.scss) 文件中，可以根据需要进行调整。

## 注意事项

1. 本项目使用 Vue 3 的 Composition API，不支持 Options API
2. 所有网络请求使用 cnpm 而不是 npm
3. 题目生成采用伪随机抽取机制结合localStorage存储已抽取题目ID，避免同一用户重复遇到相同题目
4. Cookie 时间控制精确到秒，确保验证时效性
5. 项目中避免使用 vue-router 等重型依赖，使用 `window.location.href` 实现页面跳转