import React, { useState } from 'react';
import { View, Text, Input, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import './loan.less';

// 金融产品数据
const products = [
  {
    id: 1,
    name: '惠农e贷',
    bank: '中国农业银行',
    amount: '50万',
    rate: '3.85%',
    term: '3年',
    tag: '利率特惠',
    tagColor: '#FF6B6B',
    desc: '专为农户打造的纯信用贷款，无需抵押，线上申请极速到账',
    require: ['信用分680分以上', '拥有农村户籍', '有稳定农业收入'],
    features: ['纯信用贷款', '随借随还', '手机一键申请', '最长3年期限'],
    icon: 'ny'
  },
  {
    id: 2,
    name: '乡村振兴贷',
    bank: '中国邮政储蓄银行',
    amount: '30万',
    rate: '4.35%',
    term: '5年',
    tag: '长期稳健',
    tagColor: '#4ECDC4',
    desc: '响应国家乡村振兴战略，为农户提供长期低息贷款支持',
    require: ['信用分650分以上', '有承包土地', '从事农业满2年'],
    features: ['政府贴息', '额度可循环', '还款方式灵活', '专属客户经理'],
    icon: 'xz'
  },
  {
    id: 3,
    name: '农商贷',
    bank: '农村商业银行',
    amount: '20万',
    rate: '4.9%',
    term: '1年',
    tag: '门槛低',
    tagColor: '#45B7D1',
    desc: '本地银行，更懂农户，审批快速，手续简便',
    require: ['本地户籍', '有经营场地', '无不良信用记录'],
    features: ['本地服务', '审批快', '费用透明', '续贷便捷'],
    icon: 'ns'
  },
  {
    id: 4,
    name: '农机购置贷',
    bank: '中国建设银行',
    amount: '100万',
    rate: '3.65%',
    term: '5年',
    tag: '专项补贴',
    tagColor: '#96CEB4',
    desc: '购买农机设备的专项贷款，享受国家农机购置补贴政策',
    require: ['信用分700分以上', '购买农机证明', '有农业合作社推荐'],
    features: ['额度高', '补贴多', '担保灵活', '保险配套'],
    icon: 'nj'
  }
];

// 农业项目数据
const projects = [
  { id: 1, name: '设施蔬菜种植', tag: '高效农业' },
  { id: 2, name: '生态养猪', tag: '绿色养殖' },
  { id: 3, name: '水果采摘园', tag: '休闲农业' },
  { id: 4, name: '粮食烘干仓储', tag: '产后服务' },
  { id: 5, name: '农产品电商', tag: '数字农业' },
  { id: 6, name: '稻虾共养', tag: '生态种养' },
];

const Loan: React.FC = () => {
  const [searchValue, setSearchValue] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const filteredProducts = products.filter(p => 
    p.name.includes(searchValue) || 
    p.bank.includes(searchValue) ||
    p.desc.includes(searchValue)
  );

  const filteredProjects = projects.filter(p => 
    p.name.includes(searchValue) || p.tag.includes(searchValue)
  );

  const goToDetail = (productId: number) => {
    Taro.navigateTo({
      url: `/pages/loan/product-detail?id=${productId}`
    });
  };

  return (
    <View className="loan-page">
      {/* 搜索框 */}
      <View className="search-bar">
        <Input
          className="search-input"
          placeholder="搜索农业项目或金融产品"
          value={searchValue}
          onInput={(e) => setSearchValue(e.detail.value)}
          onFocus={() => setShowSearch(true)}
        />
        {searchValue && (
          <Text className="clear-btn" onClick={() => setSearchValue('')}>✕</Text>
        )}
      </View>

      {/* 搜索结果 */}
      {showSearch && searchValue ? (
        <View className="search-result">
          <Text className="section-title">农业项目</Text>
          <View className="project-list">
            {filteredProjects.map(project => (
              <View key={project.id} className="project-tag">
                <Text className="project-name">{project.name}</Text>
                <Text className="project-tag-text">{project.tag}</Text>
              </View>
            ))}
          </View>
          
          <Text className="section-title">金融产品</Text>
          <View className="product-mini-list">
            {filteredProducts.map(product => (
              <View key={product.id} className="product-mini-item" onClick={() => goToDetail(product.id)}>
                <Text className="product-mini-name">{product.name}</Text>
                <Text className="product-mini-bank">{product.bank}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : (
        <>
          {/* 农业项目 */}
          <View className="section">
            <Text className="section-title">农业项目</Text>
            <View className="project-list">
              {projects.map(project => (
                <View key={project.id} className="project-tag">
                  <Text className="project-name">{project.name}</Text>
                  <Text className="project-tag-text">{project.tag}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* 推荐金融产品 */}
          <View className="section">
            <Text className="section-title">推荐金融产品</Text>
            
            {filteredProducts.map(product => (
              <View key={product.id} className="product-card" onClick={() => goToDetail(product.id)}>
                <View className="product-header">
                  <View className="product-icon">
                    <Text className="icon-text">{product.name.slice(0, 2)}</Text>
                  </View>
                  <View className="product-info">
                    <View className="product-name-row">
                      <Text className="product-name">{product.name}</Text>
                      <View className="product-tag" style={{ background: product.tagColor + '20', color: product.tagColor }}>
                        <Text className="tag-text">{product.tag}</Text>
                      </View>
                    </View>
                    <Text className="product-bank">{product.bank}</Text>
                  </View>
                </View>
                
                <View className="product-stats">
                  <View className="stat-item">
                    <Text className="stat-value">{product.amount}</Text>
                    <Text className="stat-label">最高额度</Text>
                  </View>
                  <View className="stat-divider"></View>
                  <View className="stat-item">
                    <Text className="stat-value">{product.rate}</Text>
                    <Text className="stat-label">年利率</Text>
                  </View>
                  <View className="stat-divider"></View>
                  <View className="stat-item">
                    <Text className="stat-value">{product.term}</Text>
                    <Text className="stat-label">最长期限</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </>
      )}
    </View>
  );
};

export default Loan;
