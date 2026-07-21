import { useEffect, useState, useRef } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro'
import './index.less';

const Index: React.FC = () => {
  const [currentDeg, setCurrentDeg] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);
  const [animStarted, setAnimStarted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const isLoggedIn = Taro.getStorageSync('isLoggedIn');
    if (!isLoggedIn) {
      Taro.redirectTo({ url: '/pages/login/login' });
    }
  }, []);

  // 圆环动画 - React state 驱动（兼容小程序环境）
  useEffect(() => {
    const targetDeg = 283;
    const targetScore = 785;
    const duration = 2000;
    const fps = 60;
    const frameInterval = 1000 / fps;
    const totalFrames = Math.ceil(duration / frameInterval);
    let frame = 0;

    const startTimer = setTimeout(() => {
      setAnimStarted(true);
    }, 300);

    return () => clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (!animStarted) return;

    const targetDeg = 283;
    const targetScore = 785;
    const duration = 2000;
    const fps = 60;
    const frameInterval = 1000 / fps;
    const totalFrames = Math.ceil(duration / frameInterval);
    let frame = 0;

    timerRef.current = setInterval(() => {
      frame++;
      const p = Math.min(frame / totalFrames, 1);
      const eased = 1 - (1 - p) * (1 - p); // easeOutQuad

      setCurrentDeg(Math.round(eased * targetDeg));
      setCurrentScore(Math.floor(eased * targetScore));

      if (p >= 1 && timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }, frameInterval);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [animStarted]);

  // conic-gradient 背景样式（由 state 驱动）
  const ringStyle = {
    background: `conic-gradient(
      from 270deg,
      #10b987 0deg,
      #10b987 ${currentDeg}deg,
      transparent ${currentDeg}deg,
      transparent 360deg
    )`
  };

  const goToCreditPage = () => { Taro.switchTab({ url: '/pages/credit/credit' }) }
  const goTorepaymentPage = () => { Taro.switchTab({ url: '/pages/repayment/repayment' }) } 
  const goToLoanPage = () => { Taro.navigateTo({ url: '/pages/loan/loan' }) } 

  return (
    <View className="index-page">
      <View className="header">
        <Text className="welcome">您好，张伯伯</Text>
        <Text className="credit-tip">今天您的信用依然很棒！</Text>
      </View>

      <View className="credit-card">
        <View className="credit-circle">
          <View className="ring-bg"></View>
          <View className="ring-progress" style={ringStyle}></View>
          <View className="ring-center">
            <Text className="credit-score">{currentScore}</Text>
            <Text className="score-unit">农信分</Text>
          </View>
        </View>
        <Text className="credit-level">信用极好</Text>
        <Text className="credit-rank">您的信用超过全国<Text className="highlight">92%</Text>农户</Text>
      </View>

      <View className="func-list">
        <View className="func-item" onClick={goToCreditPage}>
          <View className="func-left">
            <View className="func-icon shield"><Image src={require('@/images/dunpai.png')} mode="widthFix" /></View>
            <View className="func-text"><Text className="func-title">信用提升</Text><Text className="func-desc">多填资料，额度更高</Text></View>
          </View><Text className="func-arrow"></Text></View>

        <View className="func-item" onClick={goToLoanPage}>
          <View className="func-left">
            <View className="func-icon loan"><Image src={require('@/images/blank.png')} mode="widthFix" /></View>
            <View className="func-text"><Text className="func-title">我要贷款</Text><Text className="func-desc">利息更低，到账更快</Text></View>
          </View><Text className="func-arrow"></Text></View>

        <View className="func-item" onClick={goTorepaymentPage}>
          <View className="func-left">
            <View className="func-icon repayment"><Image src={require('@/images/notebook.png')} mode="widthFix" /></View>
            <View className="func-text"><Text className="func-title">还款管家</Text><Text className="func-desc">笔笔账单，清晰明了</Text></View>
          </View><Text className="func-arrow"></Text></View>
      </View>
    </View>
  );
};

export default Index;
