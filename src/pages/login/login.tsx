import { useState } from 'react';
import { View, Text, Input, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import './login.less';

const Login: React.FC = () => {
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!account.trim()) {
      setError('请输入账号');
      return;
    }
    if (!password.trim()) {
      setError('请输入密码');
      return;
    }
    if (password.length < 6) {
      setError('密码长度不能少于6位');
      return;
    }

    setError('');
    setIsLoading(true);

    // 登录处理
    await new Promise(resolve => setTimeout(resolve, 1000));

    // 保存登录状态
    Taro.setStorageSync('isLoggedIn', 'true');
    Taro.setStorageSync('userInfo', JSON.stringify({
      name: '张伯伯',
      phone: '138****8888',
      creditScore: 785,
      account: account.trim()
    }));

    Taro.showToast({
      title: '登录成功',
      icon: 'success',
      duration: 1000
    });

    setTimeout(() => {
      Taro.reLaunch({
        url: '/pages/index/index'
      });
    }, 1000);
  };

  const handleForgotPassword = () => {
    Taro.showToast({
      title: '请联系客服重置密码',
      icon: 'none',
      duration: 2000
    });
  };

  const handleRegister = () => {
    Taro.showToast({
      title: '请联系当地农商行开通账号',
      icon: 'none',
      duration: 2000
    });
  };

  const goToAgreement = () => {
    Taro.navigateTo({ url: '/pages/agreement/agreement' });
  };

  const goToPrivacy = () => {
    Taro.navigateTo({ url: '/pages/privacy/privacy' });
  };

  return (
    <View className="login-page">
      {/* 背景装饰 */}
      <View className="bg-decoration">
        <View className="circle circle-1"></View>
        <View className="circle circle-2"></View>
        <View className="circle circle-3"></View>
      </View>

      {/* Logo 区域 */}
      <View className="logo-section">
        <View className="logo-wrapper">
          <View className="logo-icon">
            <Text className="logo-text">农</Text>
          </View>
        </View>
        <Text className="app-name">农易融</Text>
        <Text className="app-slogan">农户专属金融服务平台</Text>
      </View>

      {/* 登录表单 */}
      <View className="form-section">
        <View className="form-card">
          <Text className="form-title">用户登录</Text>

          {/* 账号输入 */}
          <View className="input-group">
            <View className="input-label">
              <Text className="label-icon">👤</Text>
              <Text className="label-text">账号</Text>
            </View>
            <Input
              className="form-input"
              type="text"
              placeholder="请输入账号"
              value={account}
              onInput={(e) => setAccount(e.detail.value)}
              disabled={isLoading}
            />
          </View>

          {/* 密码输入 */}
          <View className="input-group">
            <View className="input-label">
              <Text className="label-icon">🔒</Text>
              <Text className="label-text">密码</Text>
            </View>
            <Input
              className="form-input"
              type="password"
              placeholder="请输入密码"
              value={password}
              onInput={(e) => setPassword(e.detail.value)}
              disabled={isLoading}
            />
          </View>

          {/* 错误提示 */}
          {error && (
            <View className="error-tip">
              <Text className="error-text">{error}</Text>
            </View>
          )}

          {/* 登录按钮 */}
          <Button 
            className={`login-btn ${isLoading ? 'loading' : ''}`}
            onClick={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <View className="loading-content">
                <View className="loading-spinner"></View>
                <Text className="loading-text">登录中...</Text>
              </View>
            ) : (
              <Text className="btn-text">登 录</Text>
            )}
          </Button>

          {/* 其他选项 */}
          <View className="other-options">
            <Text className="option-text" onClick={handleForgotPassword}>忘记密码？</Text>
            <Text className="option-divider">|</Text>
            <Text className="option-text" onClick={handleRegister}>注册账号</Text>
          </View>
        </View>
      </View>

      {/* 底部信息 */}
      <View className="footer-section">
        <Text className="footer-text">登录即表示同意</Text>
        <View className="agreement-links">
          <Text className="link-text" onClick={goToAgreement}>《用户协议》</Text>
          <Text className="link-text" onClick={goToPrivacy}>《隐私政策》</Text>
        </View>
      </View>
    </View>
  );
};

export default Login;
