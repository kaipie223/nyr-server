import { View, Text, ScrollView } from '@tarojs/components';
import './privacy.less';

export default function Privacy() {
  return (
    <View className="policy-page">
      <ScrollView className="policy-content" scrollY>
        <Text className="policy-title">隐私政策</Text>
        <Text className="policy-date">更新日期：2025年1月1日</Text>
        <Text className="policy-date">生效日期：2025年1月1日</Text>

        <Text className="section-title">一、引言</Text>
        <Text className="section-text">
          农易融（以下简称"我们"）深知个人信息对您的重要性，我们将按照法律法规的规定，保护您的个人信息及隐私安全。本隐私政策旨在向您说明我们如何收集、使用、存储和保护您的个人信息。
        </Text>

        <Text className="section-title">二、信息收集</Text>
        <Text className="section-text">
          2.1 在您注册、登录农易融账号时，我们需要收集您的手机号码、姓名等基本信息，用于账号创建和身份识别。
        </Text>
        <Text className="section-text">
          2.2 在您使用信用评估服务时，我们需要收集您的经营信息、土地信息、收入情况等，用于进行信用评分和贷款额度评估。
        </Text>
        <Text className="section-text">
          2.3 在您使用还款服务时，我们需要记录您的借贷信息和还款记录，用于为您提供准确的账单管理和还款提醒服务。
        </Text>

        <Text className="section-title">三、信息使用</Text>
        <Text className="section-text">
          3.1 我们使用您的个人信息主要用于：提供农业金融服务、信用评估、贷款审批、还款管理、客户服务等。
        </Text>
        <Text className="section-text">
          3.2 我们不会将您的个人信息出售或分享给第三方，除非获得您的明确授权或法律法规要求。
        </Text>
        <Text className="section-text">
          3.3 我们可能会将匿名化处理后的数据用于统计分析和产品改进。
        </Text>

        <Text className="section-title">四、信息存储与保护</Text>
        <Text className="section-text">
          4.1 您的个人信息存储于中华人民共和国境内的服务器上。
        </Text>
        <Text className="section-text">
          4.2 我们采用银行级数据加密技术保护您的信息，采取严格的数据访问控制和安全管理措施。
        </Text>
        <Text className="section-text">
          4.3 我们仅在为您提供服务所必需的期限内保留您的个人信息。
        </Text>

        <Text className="section-title">五、您的权利</Text>
        <Text className="section-text">
          5.1 您有权查询、更正、删除您的个人信息。
        </Text>
        <Text className="section-text">
          5.2 您有权撤回同意收集和使用您的个人信息。
        </Text>
        <Text className="section-text">
          5.3 您有权注销您的账号。账号注销后，我们将删除您的个人信息。
        </Text>

        <Text className="section-title">六、未成年人保护</Text>
        <Text className="section-text">
          我们的服务主要面向成年人。如果您是未成年人，请在法定监护人的陪同下使用本服务。
        </Text>

        <Text className="section-title">七、政策更新</Text>
        <Text className="section-text">
          我们可能会适时更新本隐私政策。更新后的政策将在本页面发布，并在必要时通过短信或应用内通知提醒您。
        </Text>

        <Text className="section-title">八、联系我们</Text>
        <Text className="section-text">
          如果您对本隐私政策或个人信息保护有任何疑问，请联系我们：
        </Text>
        <Text className="section-text">
          客服热线：12345-6{'\n'}
          服务时间：工作日 9:00-18:00
        </Text>

        <View className="policy-footer">
          <Text className="footer-text">农易融 · 农户专属金融服务平台</Text>
        </View>
      </ScrollView>
    </View>
  );
}
