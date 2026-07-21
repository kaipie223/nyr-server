import React, { useState } from 'react';
import { View, Text, Button, Input, RadioGroup, Radio, Textarea, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import './repay-detail.less';

// 还款数据
const repayData = {
  loanName: '大棚建设专项',
  bank: '中国农业银行',
  totalAmount: '¥120,000',
  repaidAmount: '¥0',
  pendingAmount: '¥120,000',
  dueDate: '2026-06-15',
  monthlyPayment: '¥10,000',
  term: '12期',
  currentTerm: '第1期',
  nextPayment: '¥10,000',
  nextDueDate: '2026-06-15',
};

const delayReasons = [
  { id: 'natural', label: '自然灾害（如洪涝、干旱、病虫害等）' },
  { id: 'market', label: '市场因素（农产品价格大幅下跌）' },
  { id: 'disease', label: '病虫害导致收成受损' },
  { id: 'other', label: '其他原因' },
];

const RepayDetail: React.FC = () => {
  const [showDelayModal, setShowDelayModal] = useState(false);
  const [selectedReason, setSelectedReason] = useState('');
  const [reasonDesc, setReasonDesc] = useState('');
  const [agreePolicy, setAgreePolicy] = useState(false);

  const handlePay = () => {
    Taro.showModal({
      title: '确认还款',
      content: `确认还款 ¥${repayData.nextPayment}？`,
      confirmText: '确认支付',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({
            title: '还款成功',
            icon: 'success',
            duration: 2000
          });
        }
      }
    });
  };

  const handleDelaySubmit = () => {
    if (!selectedReason) {
      Taro.showToast({ title: '请选择延期原因', icon: 'none' });
      return;
    }
    if (!reasonDesc.trim()) {
      Taro.showToast({ title: '请详细说明情况', icon: 'none' });
      return;
    }
    if (!agreePolicy) {
      Taro.showToast({ title: '请阅读并同意相关协议', icon: 'none' });
      return;
    }

    Taro.showModal({
      title: '提交申请',
      content: '延期还款申请已提交，工作人员将在1-3个工作日内与您联系。',
      showCancel: false,
      success: () => {
        setShowDelayModal(false);
      }
    });
  };

  const contactService = () => {
    Taro.showModal({
      title: '联系客服',
      content: '客服电话：400-888-6666\n服务时间：周一至周五 9:00-18:00',
      confirmText: '拨打',
      success: (res) => {
        if (res.confirm) {
          Taro.makePhoneCall({
            phoneNumber: '4008886666'
          });
        }
      }
    });
  };

  return (
    <ScrollView className="repay-detail-page" scrollY>
      {/* 贷款信息卡片 */}
      <View className="loan-info-card">
        <View className="loan-header">
          <Text className="loan-name">{repayData.loanName}</Text>
          <Text className="loan-bank">{repayData.bank}</Text>
        </View>
        <View className="loan-stats">
          <View className="stat-item">
            <Text className="stat-label">贷款总额</Text>
            <Text className="stat-value">{repayData.totalAmount}</Text>
          </View>
          <View className="stat-divider"></View>
          <View className="stat-item">
            <Text className="stat-label">已还金额</Text>
            <Text className="stat-value highlight">{repayData.repaidAmount}</Text>
          </View>
          <View className="stat-divider"></View>
          <View className="stat-item">
            <Text className="stat-label">待还金额</Text>
            <Text className="stat-value">{repayData.pendingAmount}</Text>
          </View>
        </View>
      </View>

      {/* 下期还款卡片 */}
      <View className="next-pay-card">
        <View className="next-pay-header">
          <Text className="next-pay-title">下期还款</Text>
          <Text className="next-pay-date">到期日：{repayData.nextDueDate}</Text>
        </View>
        <View className="next-pay-amount">
          <Text className="amount-symbol">¥</Text>
          <Text className="amount-value">10,000</Text>
        </View>
        <Text className="next-pay-desc">{repayData.term} · {repayData.currentTerm}</Text>
        
        <View className="pay-actions">
          <Button className="pay-btn" onClick={handlePay}>立即还款</Button>
          <Button className="delay-btn" onClick={() => setShowDelayModal(true)}>延期还款</Button>
        </View>
      </View>

      {/* 还款计划 */}
      <View className="plan-card">
        <Text className="card-title">还款计划</Text>
        <View className="plan-timeline">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((term) => (
            <View key={term} className={`timeline-item ${term === 1 ? 'current' : ''} ${term < 1 ? 'done' : ''}`}>
              <View className="timeline-dot"></View>
              <View className="timeline-content">
                <Text className="timeline-term">第{term}期</Text>
                <Text className="timeline-amount">¥10,000</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* 联系客服 */}
      <View className="service-card" onClick={contactService}>
        <View className="service-icon">
          <Text className="service-icon-text">☎</Text>
        </View>
        <View className="service-info">
          <Text className="service-title">遇到问题？</Text>
          <Text className="service-desc">联系工作人员协助处理</Text>
        </View>
        <Text className="service-arrow">›</Text>
      </View>

      {/* 延期还款弹窗 */}
      {showDelayModal && (
        <View className="delay-modal">
          <View className="modal-mask" onClick={() => setShowDelayModal(false)}></View>
          <View className="modal-content">
            <View className="modal-header">
              <Text className="modal-title">延期还款申请</Text>
              <Text className="modal-close" onClick={() => setShowDelayModal(false)}>✕</Text>
            </View>
            
            <ScrollView className="modal-body" scrollY>
              <View className="delay-info">
                <Text className="delay-info-text">当前待还金额：¥10,000</Text>
                <Text className="delay-info-text">到期日期：2026年6月15日</Text>
              </View>

              <View className="form-section">
                <Text className="form-label">延期原因 *</Text>
                <RadioGroup onChange={(e) => setSelectedReason(e.detail.value)}>
                  {delayReasons.map((reason) => (
                    <View key={reason.id} className="reason-item">
                      <Radio value={reason.id} color="#10b981" />
                      <Text className="reason-label">{reason.label}</Text>
                    </View>
                  ))}
                </RadioGroup>
              </View>

              <View className="form-section">
                <Text className="form-label">详细说明 *</Text>
                <Textarea
                  className="reason-input"
                  placeholder="请详细说明您的实际情况，以便工作人员评估..."
                  value={reasonDesc}
                  onInput={(e) => setReasonDesc(e.detail.value)}
                  maxlength={500}
                />
                <Text className="char-count">{reasonDesc.length}/500</Text>
              </View>

              <View className="form-section">
                <Text className="form-label">上传证明材料（可选）</Text>
                <View className="upload-area">
                  <Text className="upload-icon">+</Text>
                  <Text className="upload-text">添加图片</Text>
                </View>
                <Text className="upload-hint">支持 jpg、png 格式，最多上传3张</Text>
              </View>

              <View className="policy-section">
                <View className="policy-check" onClick={() => setAgreePolicy(!agreePolicy)}>
                  <View className={`checkbox ${agreePolicy ? 'checked' : ''}`}>
                    {agreePolicy && <Text className="check-mark">✓</Text>}
                  </View>
                  <Text className="policy-text">我已阅读并同意《延期还款协议》及《延期还款须知》</Text>
                </View>
              </View>
            </ScrollView>

            <View className="modal-footer">
              <Button className="contact-btn" onClick={contactService}>联系客服</Button>
              <Button className="submit-btn" onClick={handleDelaySubmit}>提交申请</Button>
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default RepayDetail;
