import { View, Text, ScrollView } from '@tarojs/components';
import { useState } from 'react';
import './consultant.less';

/** 静态FAQ数据 */
interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const faqList: FaqItem[] = [
  {
    id: 1,
    category: '信用提升',
    question: '如何提高我的信用分？',
    answer: '保持良好的还款记录是最重要的！按时还款、避免逾期，系统会自动记录您的守信行为。同时，完善个人信息（如补充经营信息、土地信息等），也能帮助系统更准确地评估您的信用，从而提升信用分。'
  },
  {
    id: 2,
    category: '贷款申请',
    question: '申请贷款需要满足什么条件？',
    answer: '您需要是农村户籍，具有稳定收入来源或经营项目，信用记录良好。不同贷款产品具体要求不同，例如"农易贷"需要信用分达到600分以上，"惠农经营贷"需要提供经营证明材料。'
  },
  {
    id: 3,
    category: '还款管理',
    question: '忘记了还款日期怎么办？',
    answer: '不用担心！您可以在"还款管家"页面查看所有待还款项的到期日。建议开启还款提醒通知，系统会在到期前3天和当天发送提醒，帮助您避免逾期。'
  },
  {
    id: 4,
    category: '惠农政策',
    question: '目前有哪些惠农贷款政策？',
    answer: '目前主要有三大惠农政策：1）利率优惠：信用分700分以上可享优惠利率；2）快速审批：小额贷款最快当天到账；3）灵活还款：支持随借随还，无提前还款手续费。具体以各银行政策为准。'
  },
  {
    id: 5,
    category: '常见问题',
    question: '贷款额度一般是多少？',
    answer: '贷款额度根据您的信用评分、经营规模和还款能力综合评估。一般小额农户贷款额度在1-10万元之间，经营类贷款最高可达50万元。您可以在"我要贷款"页面查看各产品的具体额度范围。'
  },
  {
    id: 6,
    category: '常见问题',
    question: '线上申请安全吗？',
    answer: '非常安全！我们采用银行级数据加密技术，所有信息传输都是加密的。您的个人信息仅用于信用评估和贷款审批，不会泄露给第三方。请放心使用。'
  },
  {
    id: 7,
    category: '信用提升',
    question: '信用分多久更新一次？',
    answer: '信用分每月1日自动更新。如果您的还款行为或经营情况发生变化，系统会在下一个评估周期内反映到您的信用分上。您可以在首页查看最新信用评分。'
  },
  {
    id: 8,
    category: '还款管理',
    question: '可以提前还款吗？需要手续费吗？',
    answer: '可以提前还款！我们支持随时提前结清或部分还款，不收取任何提前还款手续费。提前还款有助于提升您的信用评分。'
  }
];

export default function Consultant() {
  const [expandedIds, setExpandedIds] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState('全部');

  const categories = ['全部', ...Array.from(new Set(faqList.map(item => item.category)))];

  const filteredList = activeCategory === '全部'
    ? faqList
    : faqList.filter(item => item.category === activeCategory);

  const toggleExpand = (id: number) => {
    setExpandedIds(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  return (
    <View className="consultant-page">
      <View className="consultant-header">
        <View className="consultant-avatar">
          <View className="avatar-icon">农</View>
        </View>
        <View className="consultant-title">
          <Text className="title-main">农易融咨询中心</Text>
          <Text className="title-sub">常见问题解答 · 随时查阅</Text>
        </View>
      </View>

      <ScrollView className="category-bar" scrollX enableFlex>
        {categories.map(cat => (
          <View
            key={cat}
            className={`category-tag ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            <Text>{cat}</Text>
          </View>
        ))}
      </ScrollView>

      <ScrollView className="faq-list" scrollY>
        {filteredList.map(item => (
          <View
            key={item.id}
            className={`faq-item ${expandedIds.includes(item.id) ? 'expanded' : ''}`}
          >
            <View className="faq-question" onClick={() => toggleExpand(item.id)}>
              <View className="faq-category-tag">
                <Text>{item.category}</Text>
              </View>
              <Text className="faq-q-text">{item.question}</Text>
              <Text className="faq-arrow">{expandedIds.includes(item.id) ? '∧' : '∨'}</Text>
            </View>
            {expandedIds.includes(item.id) && (
              <View className="faq-answer">
                <View className="faq-answer-line"></View>
                <Text className="faq-a-text">{item.answer}</Text>
              </View>
            )}
          </View>
        ))}

        <View className="faq-footer">
          <Text className="footer-text">更多问题，请联系当地农商行客户经理</Text>
          <Text className="footer-text">服务热线：12345-6</Text>
        </View>
      </ScrollView>
    </View>
  );
}
