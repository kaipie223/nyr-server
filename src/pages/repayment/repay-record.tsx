import React from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import './repay-record.less';

// 全部还款记录
const allRecords = [
  {
    id: 1,
    loanName: '大棚建设专项',
    bank: '中国农业银行',
    totalAmount: '¥120,000',
    records: [
      { date: '2026-05-15', amount: '¥10,000', status: '已还', term: '第1期', method: '银行卡' },
      { date: '2026-04-15', amount: '¥10,000', status: '已还', term: '第2期', method: '银行卡' },
      { date: '2026-03-15', amount: '¥10,000', status: '已还', term: '第3期', method: '银行卡' },
    ]
  },
  {
    id: 2,
    loanName: '春耕贷款 - 种子化肥',
    bank: '邮储银行',
    totalAmount: '¥50,000',
    records: [
      { date: '2026-05-10', amount: '¥5,000', status: '已还', term: '第6期', method: '银行卡' },
      { date: '2026-04-10', amount: '¥5,000', status: '已还', term: '第5期', method: '支付宝' },
    ]
  },
  {
    id: 3,
    loanName: '农机具购置贷款',
    bank: '建设银行',
    totalAmount: '¥35,000',
    records: [
      { date: '2026-05-01', amount: '¥3,500', status: '已还', term: '第8期', method: '银行卡' },
      { date: '2026-04-01', amount: '¥3,500', status: '已还', term: '第7期', method: '银行卡' },
      { date: '2026-03-01', amount: '¥3,500', status: '已还', term: '第6期', method: '微信' },
    ]
  }
];

// 统计信息
const stats = {
  totalRepaid: '¥102,000',
  totalPending: '¥418,000',
  thisMonth: '¥28,500',
  nextDue: '2026-06-15',
  nextAmount: '¥23,500',
};

const RepayRecord: React.FC = () => {
  return (
    <ScrollView className="repay-record-page" scrollY>
      {/* 统计卡片 */}
      <View className="stats-card">
        <View className="stat-item">
          <Text className="stat-value">{stats.totalRepaid}</Text>
          <Text className="stat-label">累计已还</Text>
        </View>
        <View className="stat-divider"></View>
        <View className="stat-item">
          <Text className="stat-value">{stats.totalPending}</Text>
          <Text className="stat-label">待还总额</Text>
        </View>
      </View>

      {/* 本月还款 */}
      <View className="month-card">
        <View className="month-header">
          <Text className="month-title">本月已还</Text>
          <Text className="month-amount">{stats.thisMonth}</Text>
        </View>
        <View className="next-due">
          <View className="due-info">
            <Text className="due-label">下期还款</Text>
            <Text className="due-date">{stats.nextDue}</Text>
          </View>
          <Text className="due-amount">{stats.nextAmount}</Text>
        </View>
      </View>

      {/* 还款明细 */}
      <View className="record-section">
        <Text className="section-title">还款明细</Text>

        {allRecords.map((loan) => (
          <View key={loan.id} className="loan-record">
            <View className="loan-header">
              <View className="loan-info">
                <Text className="loan-name">{loan.loanName}</Text>
                <Text className="loan-bank">{loan.bank}</Text>
              </View>
              <View className="loan-total">
                <Text className="total-label">贷款总额</Text>
                <Text className="total-value">{loan.totalAmount}</Text>
              </View>
            </View>

            <View className="record-list">
              {loan.records.map((record, index) => (
                <View key={index} className="record-item">
                  <View className="record-date-col">
                    <Text className="record-date">{record.date}</Text>
                    <Text className="record-term">{record.term}</Text>
                  </View>
                  <View className="record-amount-col">
                    <Text className="record-amount">{record.amount}</Text>
                    <Text className="record-method">{record.method}</Text>
                  </View>
                  <View className="record-status">
                    <Text className="status-text">{record.status}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>

      {/* 汇总 */}
      <View className="summary-card">
        <Text className="summary-title">还款汇总</Text>
        <View className="summary-row">
          <Text className="summary-label">累计还款次数</Text>
          <Text className="summary-value">18次</Text>
        </View>
        <View className="summary-row">
          <Text className="summary-label">最近还款</Text>
          <Text className="summary-value">2026-05-15</Text>
        </View>
        <View className="summary-row">
          <Text className="summary-label">还款方式偏好</Text>
          <Text className="summary-value">银行卡</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default RepayRecord;
