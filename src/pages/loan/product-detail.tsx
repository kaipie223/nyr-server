import React, { useState, useEffect } from 'react';
import { View, Text, Image, Button, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import './product-detail.less';

// 金融产品数据
const products = [
  {
    id: 1,
    name: '惠农e贷',
    bank: '中国农业银行',
    bankIcon: 'ABC',
    amount: '50万',
    rate: '3.85%',
    term: '3年',
    tag: '利率特惠',
    tagColor: '#FF6B6B',
    desc: '专为农户打造的纯信用贷款，无需抵押，线上申请极速到账。支持农业生产的各个环节，从种植、养殖到农产品加工，提供全方位的资金支持。',
    require: [
      { text: '信用分680分以上', icon: '✓' },
      { text: '拥有农村户籍', icon: '✓' },
      { text: '有稳定农业收入', icon: '✓' },
      { text: '年龄22-60周岁', icon: '✓' }
    ],
    features: [
      { title: '纯信用贷款', desc: '无需抵押担保' },
      { title: '随借随还', desc: '用多少借多少' },
      { title: '手机申请', desc: '5分钟完成审批' },
      { title: '最长3年', desc: '期限灵活' }
    ],
    process: [
      { step: '01', title: '在线申请', desc: '手机银行提交申请' },
      { step: '02', title: '资料审核', desc: '系统自动审批' },
      { step: '03', title: '签订合同', desc: '线上电子签约' },
      { step: '04', title: '款项到账', desc: '最快当天放款' }
    ],
    notice: [
      '实际利率以审批结果为准',
      '贷款资金仅限用于农业生产',
      '请保持良好还款记录'
    ]
  },
  {
    id: 2,
    name: '乡村振兴贷',
    bank: '中国邮政储蓄银行',
    bankIcon: 'PSBC',
    amount: '30万',
    rate: '4.35%',
    term: '5年',
    tag: '长期稳健',
    tagColor: '#4ECDC4',
    desc: '响应国家乡村振兴战略，为农户提供长期低息贷款支持。享受政府贴息政策，降低农户融资成本，助力农业现代化发展。',
    require: [
      { text: '信用分650分以上', icon: '✓' },
      { text: '有承包土地证明', icon: '✓' },
      { text: '从事农业满2年', icon: '✓' },
      { text: '年龄18-65周岁', icon: '✓' }
    ],
    features: [
      { title: '政府贴息', desc: '部分利息由政府承担' },
      { title: '额度可循环', desc: '随还随借' },
      { title: '还款灵活', desc: '多种还款方式' },
      { title: '专属服务', desc: '专属客户经理' }
    ],
    process: [
      { step: '01', title: '提交申请', desc: '线下网点或线上申请' },
      { step: '02', title: '资质审核', desc: '3个工作日内完成' },
      { step: '03', title: '签订协议', desc: '政府+银行双重协议' },
      { step: '04', title: '放款到账', desc: '补贴后低息贷款' }
    ],
    notice: [
      '享受政府贴息需符合当地政策',
      '需定期提交经营报告',
      '提前还款可能有违约金'
    ]
  },
  {
    id: 3,
    name: '农商贷',
    bank: '农村商业银行',
    bankIcon: 'SRCB',
    amount: '20万',
    rate: '4.9%',
    term: '1年',
    tag: '门槛低',
    tagColor: '#45B7D1',
    desc: '本地银行，更懂农户需求。审批快速，手续简便，是您身边的贴心银行。支持多种农业经营场景。',
    require: [
      { text: '本地户籍居民', icon: '✓' },
      { text: '有经营场地', icon: '✓' },
      { text: '无不良信用记录', icon: '✓' },
      { text: '年龄20-65周岁', icon: '✓' }
    ],
    features: [
      { title: '本地服务', desc: '网点多 服务好' },
      { title: '审批快', desc: '最快2小时放款' },
      { title: '费用透明', desc: '无隐形收费' },
      { title: '续贷便捷', desc: '老客户优先' }
    ],
    process: [
      { step: '01', title: '咨询申请', desc: '就近网点办理' },
      { step: '02', title: '调查评估', desc: '客户经理上门' },
      { step: '03', title: '审批签约', desc: '当天完成' },
      { step: '04', title: '即时放款', desc: '立等可取' }
    ],
    notice: [
      '利率视客户资质浮动',
      '需提供经营证明材料',
      '续贷需提前30天申请'
    ]
  },
  {
    id: 4,
    name: '农机购置贷',
    bank: '中国建设银行',
    bankIcon: 'CCB',
    amount: '100万',
    rate: '3.65%',
    term: '5年',
    tag: '专项补贴',
    tagColor: '#96CEB4',
    desc: '购买农机设备的专项贷款，享受国家农机购置补贴政策。额度高，期限长，让您的农业机械化之路更加顺畅。',
    require: [
      { text: '信用分700分以上', icon: '✓' },
      { text: '购买农机证明', icon: '✓' },
      { text: '有农业合作社推荐', icon: '✓' },
      { text: '年龄25-55周岁', icon: '✓' }
    ],
    features: [
      { title: '额度高', desc: '最高可贷100万' },
      { title: '补贴多', desc: '叠加多项优惠' },
      { title: '担保灵活', desc: '可与补贴挂钩' },
      { title: '保险配套', desc: '赠送农机保险' }
    ],
    process: [
      { step: '01', title: '选购农机', desc: '确定设备型号' },
      { step: '02', title: '贷款申请', desc: '提交购机合同' },
      { step: '03', title: '审批放款', desc: '贷款直接打给经销商' },
      { step: '04', title: '提机作业', desc: '开始农业生产' }
    ],
    notice: [
      '贷款额度与农机价格挂钩',
      '需配合GPS定位监控',
      '补贴款优先偿还贷款'
    ]
  }
];

const ProductDetail: React.FC = () => {
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    const { id } = Taro.getCurrentInstance().router?.params || {};
    const foundProduct = products.find(p => p.id === Number(id));
    if (foundProduct) {
      setProduct(foundProduct);
    }
  }, []);

  const handleApply = () => {
    Taro.showModal({
      title: '申请贷款',
      content: `您正在申请 ${product?.name}，是否继续？`,
      confirmText: '确认申请',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({
            title: '申请已提交',
            icon: 'success',
            duration: 2000
          });
        }
      }
    });
  };

  if (!product) {
    return <View className="loading">加载中...</View>;
  }

  return (
    <ScrollView className="detail-page" scrollY>
      {/* 头部信息 */}
      <View className="detail-header">
        <View className="header-top">
          <View className="bank-logo">
            <Text className="bank-text">{product.bankIcon}</Text>
          </View>
          <View className="header-info">
            <View className="name-row">
              <Text className="product-name">{product.name}</Text>
              <View className="tag" style={{ background: product.tagColor + '20', color: product.tagColor }}>
                <Text className="tag-text">{product.tag}</Text>
              </View>
            </View>
            <Text className="bank-name">{product.bank}</Text>
          </View>
        </View>
        
        <View className="key-stats">
          <View className="stat-box">
            <Text className="stat-value">{product.amount}</Text>
            <Text className="stat-label">最高额度</Text>
          </View>
          <View className="stat-divider"></View>
          <View className="stat-box">
            <Text className="stat-value highlight">{product.rate}</Text>
            <Text className="stat-label">年利率</Text>
          </View>
          <View className="stat-divider"></View>
          <View className="stat-box">
            <Text className="stat-value">{product.term}</Text>
            <Text className="stat-label">最长期限</Text>
          </View>
        </View>
      </View>

      {/* 产品介绍 */}
      <View className="detail-card">
        <Text className="card-title">产品介绍</Text>
        <Text className="card-desc">{product.desc}</Text>
      </View>

      {/* 申请条件 */}
      <View className="detail-card">
        <Text className="card-title">申请条件</Text>
        <View className="require-list">
          {product.require.map((item: any, index: number) => (
            <View key={index} className="require-item">
              <View className="check-icon">
                <Text className="check-text">{item.icon}</Text>
              </View>
              <Text className="require-text">{item.text}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 产品特点 */}
      <View className="detail-card">
        <Text className="card-title">产品特点</Text>
        <View className="feature-grid">
          {product.features.map((item: any, index: number) => (
            <View key={index} className="feature-item">
              <Text className="feature-title">{item.title}</Text>
              <Text className="feature-desc">{item.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 申请流程 */}
      <View className="detail-card">
        <Text className="card-title">申请流程</Text>
        <View className="process-list">
          {product.process.map((item: any, index: number) => (
            <View key={index} className="process-item">
              <View className="step-num">{item.step}</View>
              <View className="step-content">
                <Text className="step-title">{item.title}</Text>
                <Text className="step-desc">{item.desc}</Text>
              </View>
              {index < product.process.length - 1 && <View className="step-line"></View>}
            </View>
          ))}
        </View>
      </View>

      {/* 注意事项 */}
      <View className="detail-card notice-card">
        <Text className="card-title">注意事项</Text>
        {product.notice.map((item: any, index: number) => (
          <View key={index} className="notice-item">
            <Text className="notice-dot">•</Text>
            <Text className="notice-text">{item}</Text>
          </View>
        ))}
      </View>

      {/* 申请按钮 */}
      <View className="apply-section">
        <Button className="apply-btn" onClick={handleApply}>
          立即申请
        </Button>
        <Text className="apply-tip">* 具体审批结果以银行审核为准</Text>
      </View>
    </ScrollView>
  );
};

export default ProductDetail;
