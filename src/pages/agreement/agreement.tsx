import { View, Text, ScrollView } from '@tarojs/components';
import './agreement.less';

export default function Agreement() {
  return (
    <View className="policy-page">
      <ScrollView className="policy-content" scrollY>
        <Text className="policy-title">用户服务协议</Text>
        <Text className="policy-date">更新日期：2025年1月1日</Text>
        <Text className="policy-date">生效日期：2025年1月1日</Text>

        <Text className="section-title">一、总则</Text>
        <Text className="section-text">
          1.1 欢迎使用农易融（以下简称"本平台"）服务。本协议是您与本平台之间关于使用农易融服务所订立的协议。
        </Text>
        <Text className="section-text">
          1.2 请您在使用本平台服务前仔细阅读本协议。您点击"同意"或实际使用本平台服务，即表示您已充分阅读、理解并接受本协议的全部内容。
        </Text>
        <Text className="section-text">
          1.3 本平台有权根据需要不时修订本协议。修订后的协议一经发布即生效，替代原协议。
        </Text>

        <Text className="section-title">二、服务内容</Text>
        <Text className="section-text">
          2.1 本平台为农户提供信用评估、贷款申请、还款管理等农业金融服务。
        </Text>
        <Text className="section-text">
          2.2 信用评估服务：基于您提供的个人信息和经营数据，为您生成信用评分，帮助金融机构了解您的信用状况。
        </Text>
        <Text className="section-text">
          2.3 贷款申请服务：展示适合您的贷款产品，协助您向合作金融机构提交贷款申请。
        </Text>
        <Text className="section-text">
          2.4 还款管理服务：记录您的借贷信息，提供还款提醒和账单管理功能。
        </Text>

        <Text className="section-title">三、用户权利与义务</Text>
        <Text className="section-text">
          3.1 您应提供真实、准确、完整的个人信息，并在信息变更时及时更新。
        </Text>
        <Text className="section-text">
          3.2 您应妥善保管账号和密码，对以您账号进行的所有活动承担责任。
        </Text>
        <Text className="section-text">
          3.3 您不得利用本平台从事违法违规活动，不得干扰本平台的正常运行。
        </Text>
        <Text className="section-text">
          3.4 您有权随时停止使用本平台服务，并申请注销账号。
        </Text>

        <Text className="section-title">四、免责声明</Text>
        <Text className="section-text">
          4.1 本平台提供的信用评分仅供参考，最终贷款审批结果以金融机构的实际审核为准。
        </Text>
        <Text className="section-text">
          4.2 本平台不对因网络故障、系统维护、第三方原因等导致的服务中断承担责任。
        </Text>
        <Text className="section-text">
          4.3 贷款产品的利率、额度、期限等信息以金融机构实际发布为准，本平台不承担因信息变更导致的任何责任。
        </Text>

        <Text className="section-title">五、知识产权</Text>
        <Text className="section-text">
          5.1 本平台的所有内容，包括但不限于文字、图片、软件、界面设计等，其知识产权归本平台所有。
        </Text>
        <Text className="section-text">
          5.2 未经本平台书面许可，您不得复制、修改、传播、出售本平台的任何内容。
        </Text>

        <Text className="section-title">六、违约责任</Text>
        <Text className="section-text">
          如您违反本协议约定，本平台有权暂停或终止向您提供服务，并保留追究法律责任的权利。
        </Text>

        <Text className="section-title">七、法律适用与争议解决</Text>
        <Text className="section-text">
          7.1 本协议的订立、执行和解释适用中华人民共和国法律。
        </Text>
        <Text className="section-text">
          7.2 因本协议引起的争议，双方应友好协商解决；协商不成的，任何一方均有权向有管辖权的人民法院提起诉讼。
        </Text>

        <Text className="section-title">八、联系我们</Text>
        <Text className="section-text">
          如果您对本协议有任何疑问，请联系我们：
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
