import { View, Text, Image } from '@tarojs/components';
import React from 'react';
import Taro from '@tarojs/taro';
import './credit.less';


export default function Credit() {
  const handleViewDetail = () => {
    Taro.navigateTo({
      url: '/pages/credit/credit-detail'
    });
  };

  return (
    <View className="credit-page">
      <View className="page-title">信用趋势</View>
      <Text className="page-desc">记录您每一步的信用成长</Text>
      <View className="trend-card">
        <Image
         
          src={require('@/images/cruvel.png')}
          className="trend-image"
          mode="widthFix" 
        />
        <View className="score-rise">
          <Text className="score-text">本月提升 10 分</Text>
          <Text className="detail-btn" onClick={handleViewDetail}>查看详情</Text>
        </View>
      </View>
      <View className="tips-card">
        <Text className="tips-title">提分建议</Text>
        
        <View className="tips-item">
          <View className="tips-icon"></View>
          <View className="tips-content">
            <Text className="tips-heading">及时归还贷款</Text>
            <Text className="tips-desc">保持良好的还款习惯是信用增长的核心，建议开启自动还款功能。</Text>
          </View>
        </View>

        <View className="tips-item">
          <View className="tips-icon"></View>
          <View className="tips-content">
            <Text className="tips-heading">完善农户资料</Text>
            <Text className="tips-desc">上传您最新的承包合同或经营许可证，可大幅提升评估精准度。</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
