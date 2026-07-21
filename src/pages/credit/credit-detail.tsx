import { View, Text } from '@tarojs/components';
import React from 'react';
import './credit-detail.less';

export default function CreditDetail() {
  return (
    <View className="credit-detail-page">
      <View className="detail-header">
        <View className="header-icon">
          <Text className="icon-text">+10</Text>
        </View>
        <View className="header-info">
          <Text className="header-title">信用提升详情</Text>
          <Text className="header-date">2026年5月</Text>
        </View>
      </View>

      <View className="detail-card">
        <Text className="card-title">提升明细</Text>
        
        <View className="detail-item">
          <View className="item-left">
            <View className="item-icon success-icon">✓</View>
            <View className="item-info">
              <Text className="item-title">按时还款</Text>
              <Text className="item-desc">本月贷款按时还款</Text>
            </View>
          </View>
          <Text className="item-score">+5</Text>
        </View>

        <View className="detail-item">
          <View className="item-left">
            <View className="item-icon success-icon">✓</View>
            <View className="item-info">
              <Text className="item-title">资料完善</Text>
              <Text className="item-desc">完善了经营资质信息</Text>
            </View>
          </View>
          <Text className="item-score">+3</Text>
        </View>

        <View className="detail-item">
          <View className="item-left">
            <View className="item-icon success-icon">✓</View>
            <View className="item-info">
              <Text className="item-title">活跃度提升</Text>
              <Text className="item-desc">本月登录次数达标</Text>
            </View>
          </View>
          <Text className="item-score">+2</Text>
        </View>
      </View>

      <View className="tips-card">
        <Text className="tips-title">继续保持</Text>
        <Text className="tips-desc">保持良好的信用习惯，下月还有机会继续提升！按时还款、完善资料都能帮助您提升信用分数。</Text>
      </View>
    </View>
  );
}
