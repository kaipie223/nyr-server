import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro'
import './index.less';

// 【修正1】只保留这一个组件定义
const Index: React.FC = () => {

  // 跳转函数写在这里
  const goToCreditPage = () => {
    // 【修正2】路径去掉 /src，确保和 app.config.ts 里配置的一致
    Taro.switchTab({
      url: '/pages/credit/credit' 
    })
  }
  const goTorepaymentPage = () => {
    Taro.switchTab({
      url:'/pages/repayment/repayment'
    })
  } 

  // 【修正3】把页面结构放在这里面，不需要再写一个 function Index
  return (
    <View className="index-page">
      {/* 顶部欢迎语 */}
      <View className="header">
        <Text className="welcome">您好，张伯伯</Text>
        <Text className="credit-tip">今天您的信用依然很棒！</Text>
      </View>

      {/* 信用分卡片 */}
      <View className="credit-card">
        <View className="credit-circle">
          <Text className="credit-score">785</Text>
          <Text className="credit-level">信用极好</Text>
          <View className="circle-bg"></View>
        </View>
        <Text className="credit-rank">
           您的信用超过全国92%农户
        </Text>
      </View>

      {/* 功能列表 */}
      <View className="func-list">
        {/* 信用提升 */}
        <View className="func-item" onClick={goToCreditPage}>
          <View className="func-left">
            <View className="func-icon shield">
              <Image src={require('@/images/dunpai.png')} mode="widthFix" />
            </View>
            <View className="func-text">
              <Text className="func-title">信用提升</Text>
              <Text className="func-desc">多填资料，额度更高</Text>
            </View>
          </View>
          <Text className="func-arrow"></Text>
        </View>

        {/* 我要贷款 */}
        <View className="func-item">
          <View className="func-left">
            <View className="func-icon loan">
              <Image src={require('@/images/blank.png')} mode="widthFix" />
            </View>
            <View className="func-text">
              <Text className="func-title">我要贷款</Text>
              <Text className="func-desc">利息更低，到账更快</Text>
            </View>
          </View>
          <Text className="func-arrow"></Text>
        </View>

        {/* 还款管家 */}
        <View className="func-item" onClick={goTorepaymentPage}>
          <View className="func-left">
            <View className="func-icon repayment">
              <Image src={require('@/images/notebook.png')} mode="widthFix" />
            </View>
            <View className="func-text">
              <Text className="func-title">还款管家</Text>
              <Text className="func-desc">笔笔账单，清晰明了</Text>
            </View>
          </View>
          <Text className="func-arrow"></Text>
        </View>
      </View>
    </View>
  );
}

// export default 放在最外面
export default Index;