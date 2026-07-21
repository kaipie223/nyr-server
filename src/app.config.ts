// src/app.config.ts - 小程序全局核心配置（必须有 pages 字段）
export default {
    // 小程序基础配置
    pages: [
      'pages/index/index',    // 首页
      'pages/credit/credit',  // 信用成长
      'pages/credit/credit-detail', // 信用提升详情
      'pages/repayment/repayment', // 还款管家
      'pages/repayment/repay-detail', // 还款详情
      'pages/repayment/repay-record', // 还款明细
      'pages/loan/loan',      // 我要贷款
      'pages/loan/product-detail', // 产品详情
      'pages/consultant/consultant', // 咨询中心
      'pages/login/login',       // 登录页（非tabBar）
      'pages/privacy/privacy',   // 隐私政策
      'pages/agreement/agreement' // 用户协议
    ],
    window: {
      backgroundTextStyle: 'light',
      navigationBarBackgroundColor: '#fff',
      navigationBarTitleText: '农易融',
      navigationBarTextStyle: 'black'
    },
    // 底部 TabBar 配置（和之前的配置一致）
    tabBar: {
      color: '#666',
      selectedColor: '#2ECC71',
      backgroundColor: '#fff',
      borderStyle: 'white',
      list: [
        {
          pagePath: 'pages/index/index',
          text: '首页',
          iconPath: 'images/index_normal.png',
          selectedIconPath: 'images/index_selected.png'
        },
        {
          pagePath: 'pages/credit/credit',
          text: '信用提升',
          iconPath: 'images/credit_normal.png',
          selectedIconPath: 'images/credit_selected.png'
        },
        {
          pagePath: 'pages/repayment/repayment',
          text: '还款管家',
          iconPath: 'images/replayment_normal.png',
          selectedIconPath: 'images/replayment_selected.png'
        },
        {
          pagePath: 'pages/consultant/consultant',
          text: '咨询中心',
          iconPath: 'images/ai_normal.png',
          selectedIconPath: 'images/ai_selected.png'
        }
      ]
    },
    // 其他默认配置
    enablePullDownRefresh: false,
    appid: 'wx70d7dc713847be89' // 你的小程序appid（不用改）
  }