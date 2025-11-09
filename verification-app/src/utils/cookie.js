import Cookies from 'js-cookie'

// Cookie工具类：封装验证相关的Cookie操作

/**
 * 设置验证成功状态
 * 过期时间：7天
 */
export function setVerifySuccess() {
  Cookies.set('verifySuccess', 'true', { expires: 7 })
}

/**
 * 设置验证失败时间
 * 过期时间：2分钟
 */
export function setVerifyFail() {
  const failTime = new Date().getTime()
  Cookies.set('verifyFailTime', failTime, { expires: 2 / (24 * 60) }) // 2分钟 = 2/(24*60)天
}

/**
 * 获取验证状态
 * @returns {Object} 包含状态信息的对象
 * - status: 'success'(验证成功) | 'forbidden'(禁止访问) | 'none'(无状态)
 * - remainingTime: 剩余禁止时间（秒）
 */
export function getVerifyStatus() {
  // 检查是否有验证成功的Cookie且未过期
  const verifySuccess = Cookies.get('verifySuccess')
  if (verifySuccess === 'true') {
    return { status: 'success' }
  }

  // 检查是否有验证失败的Cookie
  const failTime = Cookies.get('verifyFailTime')
  if (failTime) {
    const currentTime = new Date().getTime()
    const elapsed = (currentTime - parseInt(failTime)) / 1000 // 已经过的时间（秒）
    const remainingTime = Math.max(0, 120 - elapsed) // 剩余禁止时间（秒）

    // 如果在2分钟限制期内
    if (remainingTime > 0) {
      return { status: 'forbidden', remainingTime }
    } else {
      // 过期了，删除Cookie
      Cookies.remove('verifyFailTime')
    }
  }

  // 默认无状态
  return { status: 'none' }
}

/**
 * 清除所有验证相关的Cookie
 */
export function clearVerifyCookies() {
  Cookies.remove('verifySuccess')
  Cookies.remove('verifyFailTime')
}