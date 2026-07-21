import { View, Text, Button } from '@tarojs/components';
import React from 'react';
import Taro from '@tarojs/taro';
import './repayment.less';

export default function Repayment() {
  const goToPay = () => {
    Taro.navigateTo({
      url: '/pages/repayment/repay-detail'
    });
  };

  const goToRecord = () => {
    Taro.navigateTo({
      url: '/pages/repayment/repay-record'
    });
  };

  return (
    <View className="repayment-page">
      {/* 下期应还卡片 */}
      <View className="repay-card">
        <Text className="repay-label">下期应还(元)</Text>
        <Text className="repay-amount">¥120,000</Text>
        <View className="repay-btns">
          <Button className="repay-btn pay" onClick={goToPay}>去还款</Button>
          <Button className="repay-btn detail" onClick={goToRecord}>明细</Button>
        </View>
      </View>

      {/* 还款计划列表 */}
      <View className="plan-list">
        <Text className="plan-title">还款计划</Text>

        <View className="plan-item">
          <View className="plan-header">
            <Text className="plan-name">春耕贷款 - 种子化肥</Text>
            <Text className="plan-status repaying">还款中</Text>
          </View>
          <Text className="plan-time">申请时间：2023-11-20</Text>
          <Text className="plan-money">¥50,000</Text>
        </View>

        <View className="plan-item">
          <View className="plan-header">
            <Text className="plan-name">大棚建设专项</Text>
            <Text className="plan-status to-repay">待还款</Text>
          </View>
          <Text className="plan-time">申请时间：2023-09-15</Text>
          <Text className="plan-money">¥120,000</Text>
          <Text className="plan-remind">⚠️ 这笔款项快到期了，记得还哦。</Text>
        </View>

        <View className="plan-item">
          <View className="plan-header">
            <Text className="plan-name">农机具购置贷款</Text>
            <Text className="plan-status repaying">还款中</Text>
          </View>
          <Text className="plan-time">申请时间：2023-05-10</Text>
          <Text className="plan-money">¥35,000</Text>
        </View>
      </View>
    </View>
  );
}