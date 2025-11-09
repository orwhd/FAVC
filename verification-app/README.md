# 答题验证网页

本项目是一个基于 Vue 3 + Vite + Pinia + js-cookie 技术栈实现的答题验证网页，用于用户访问系统前的身份验证。

## 项目结构

```
src/
├── views/
│   └── VerificationPage.vue         # 验证主页面（控制流程、Cookie 判断、进度管理）
├── components/
│   └── Question.vue                 # 单题渲染组件（接收题目数据、处理答案输入 / 提交）
├── store/
│   └── verificationStore.js         # Pinia 状态（题目列表、当前题索引、用户答案、成功 / 失败状态）
├── api/
│   └── questionBank.js              # 题库定义（固定题、普通题库、混淆题库）
├── utils/
│   ├── cookie.js                    # Cookie 工具（封装 setSuccess、setFail、getVerifyStatus 等方法）
│   └── questionUtil.js              # 题目生成工具（generateQuestions (type)：type 为 "full"/"simple"）
├── assets/styles/
│   └── verification.scss            # 全局验证页面样式
├── App.vue                          # 根组件（挂载 VerificationPage）
└── main.js                          # 入口文件（初始化 Vue、Pinia、js-cookie、Element Plus）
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
   - 循环取题机制避免题目重复

3. 答题过程：
   - 同一时间只显示一道题
   - 用户提交答案后实时校验正确性
   - 全部答完后判断验证结果（必须100%正确才算通过）

### Cookie 管理

- 验证成功：设置 "verifySuccess" Cookie，有效期7天
- 验证失败：设置 "verifyFailTime" Cookie，有效期2分钟

## 使用方法

### 1. 安装依赖

由于网络问题，使用 cnpm 而不是 npm：

```bash
# 确保在 verification-app 目录下
cd verification-app

# 安装项目所需依赖（如果尚未安装）
cnpm install pinia js-cookie element-plus sass
```

### 2. 启动开发服务器

```bash
cnpm run dev
```

### 3. 构建生产版本

```bash
cnpm run build
```

## 自定义配置

### 扩展题库

编辑 [src/api/questionBank.js](file:///c%3A/Users/li/Desktop/try1/verification-app/src/api/questionBank.js) 文件，向对应题库数组中添加新题目：

- `fixedQuestions`：固定题库（每次验证都会出现）
- `normalQuestions`：普通题库
- `confusingQuestions`：混淆题库

### 修改 Cookie 过期时间

编辑 [src/utils/cookie.js](file:///c%3A/Users/li/Desktop/try1/verification-app/src/utils/cookie.js) 文件，修改对应函数中的 `expires` 参数：

- `setVerifySuccess()`：验证成功 Cookie 的过期时间（默认7天）
- `setVerifyFail()`：验证失败 Cookie 的过期时间（默认2分钟）

### 修改跳转路径

编辑 [src/views/VerificationPage.vue](file:///c%3A/Users/li/Desktop/try1/verification-app/src/views/VerificationPage.vue) 文件，修改验证成功后的跳转路径：

```javascript
// 模拟跳转到主页
router.push('/home')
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

全局样式定义在 [src/assets/styles/verification.scss](file:///c%3A/Users/li/Desktop/try1/verification-app/src/assets/styles/verification.scss) 文件中，可以根据需要进行调整。

## 注意事项

1. 本项目使用 Vue 3 的 Composition API，不支持 Options API
2. 所有网络请求使用 cnpm 而不是 npm
3. 题目生成采用循环取题机制，避免用户重复遇到相同题目
4. Cookie 时间控制精确到秒，确保验证时效性