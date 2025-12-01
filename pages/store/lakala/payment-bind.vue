<template>
  <view class="payment-bind-container">
    <view class="page-header">
      <view class="page-title">实名认证</view>
    </view>
    
    <view class="tips-box">
      <text class="tips-text">请保存下方微信、支付宝实名认证二维码，分别用 微信、支付宝扫码进行实名认证</text>
    </view>
    
    <!-- 修改为单个二维码显示 -->
    <view class="qrcode-single-container">
      <view class="qrcode-box">
        <!-- <view class="qrcode-title">扫码进行实名认证</view> -->
        <!-- <img :src="domain + '/static/img/wd_ic005@2x.png'" alt=""> -->
        <image class="qrcode-image" :src="domain + '/static/img/wx.png'" mode="aspectFit"></image>
     
      </view>
    </view>
    
    <view class="save-btn" @click="saveQrCode">保存二维码</view>
    
    <view class="auth-status-container">
      <view class="auth-status-item">
        <view class="auth-status-label">微信认证状态</view>
        <view class="auth-status-info">
          <text>商户号：{{ wechatMerchantId }}</text>
          <view class="auth-btn" @click="handleAuth('wechat')">已认证</view>
        </view>
      </view>
      
      <view class="auth-status-item">
        <view class="auth-status-label">支付宝认证状态</view>
        <view class="auth-status-info">
          <text>商户号：{{ alipayMerchantId }}</text>
          <view class="auth-btn" @click="handleAuth('alipay')">已认证</view>
        </view>
      </view>
    </view>
    
    <view class="back-btn" @click="goBack">返回</view>
  </view>
</template>

<script>
import { getPaymentBindInfo, updatePaymentBindStatus,getStatus } from '@/api/store';
import { HTTP_REQUEST_URL } from '@/config/app';
export default {
  data() {
    return {
      // 使用域名拼接的方式获取二维码图片
      qrcodeUrl: '/static/img/wx.png',
      wechatMerchantId: '735798099', // 微信商户号
      alipayMerchantId: '2088660650176593', // 支付宝商户号
      wechatStatus: 0, // 微信认证状态：0-未认证，1-已认证
      alipayStatus: 0, // 支付宝认证状态：0-未认证，1-已认证
      isViewMode: false ,// 是否为查看模式
      domain: HTTP_REQUEST_URL,
    };
  },
  onLoad(options) {
    // 判断是否为查看模式
    if (options.mode === 'view') {
      this.isViewMode = true;
    }
    
    // 获取认证信息
    this.getBindInfo();
  },
  methods: {
    // 获取认证绑定信息
    async getBindInfo() {
      try {
        uni.showLoading({
          title: '加载中...'
        });
        
        const res = await getPaymentBindInfo();
        if (res.status === 200 && res.data) {
          // 更新页面数据
          this.wechatMerchantId = res.data.wechat_merchant_id || '735798099';
          this.alipayMerchantId = res.data.alipay_merchant_id || '2088660650176593';
          this.wechatStatus = res.data.wechat_status || 0;
          this.alipayStatus = res.data.alipay_status || 0;
        } else {
          uni.showToast({
            title: '获取认证信息失败',
            icon: 'none'
          });
        }
      } catch (error) {
        console.error('获取认证信息出错：', error);
        uni.showToast({
          title: '获取认证信息失败',
          icon: 'none'
        });
      } finally {
        uni.hideLoading();
      }
    },
    
    // 保存二维码
    // 保存二维码
    saveQrCode() {
      uni.showLoading({
        title: '保存中...'
      });
      
      // 确保URL没有双斜杠问题
      const fullUrl = this.domain.endsWith('/') ? 
        this.domain + this.qrcodeUrl.replace(/^\//, '') : 
        this.domain + this.qrcodeUrl;
      
      // 下载图片 - 使用修正后的完整URL
      console.log('下载图片的URL：', fullUrl);
      
      uni.downloadFile({
        url: fullUrl,
        success: (res) => {
          if (res.statusCode === 200) {
            // 由于saveImageToPhotosAlbum未实现，使用替代方法
            // 方法1：使用uni.openDocument预览，用户可以从预览界面保存
            uni.openDocument({
              filePath: res.tempFilePath,
              showMenu: true,
              success: function() {
                uni.showToast({
                  title: '请从预览界面保存图片',
                  icon: 'none',
                  duration: 2000
                });
              },
              fail: function() {
                // 如果openDocument也不支持，提供复制到剪贴板的选项
                uni.setClipboardData({
                  data: fullUrl,
                  success: function() {
                    uni.showToast({
                      title: '图片链接已复制，请在浏览器中打开并保存',
                      icon: 'none',
                      duration: 3000
                    });
                  }
                });
              }
            });
          } else {
            uni.showToast({
              title: '下载图片失败',
              icon: 'none'
            });
          }
        },
        fail: () => {
          uni.showToast({
            title: '下载图片失败',
            icon: 'none'
          });
        },
        complete: () => {
          uni.hideLoading();
        }
      });
    },
    
    // 处理认证
    async handleAuth(type) {
      // 如果已认证，则不做处理
      if ((type === 'wechat' && this.wechatStatus === 1) || 
          (type === 'alipay' && this.alipayStatus === 1)) {
        uni.showToast({
          title: '已完成认证',
          icon: 'success'
        });
        return;
      }
      
      // 确认是否已完成认证
      uni.showModal({
        title: '认证确认',
        content: `您是否已完成${type === 'wechat' ? '微信' : '支付宝'}扫码认证？`,
        success: async (res) => {
          if (res.confirm) {
            try {
              uni.showLoading({
                title: '提交中...'
              });
              
              // 更新认证状态
              const updateRes = await updatePaymentBindStatus({
                type: type,
                status: 1
              });
              
              if (updateRes.status === 200) {
                uni.showToast({
                  title: '认证状态已更新',
                  icon: 'success'
                });
                
                // 更新本地状态
                if (type === 'wechat') {
                  this.wechatStatus = 1;
                } else {
                  this.alipayStatus = 1;
                }
              } else {
                uni.showToast({
                  title: updateRes.message || '更新失败',
                  icon: 'none'
                });
              }
            } catch (error) {
              console.error('更新认证状态出错：', error);
              uni.showToast({
                title: '更新认证状态失败',
                icon: 'none'
              });
            } finally {
              uni.hideLoading();
            }
          }
        }
      });
    },
    
    // 返回上一页
    goBack() {
      uni.navigateBack();
    }
  }
};
</script>

<style lang="scss" scoped>
.payment-bind-container {
  padding: 30rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.page-header {
  margin-bottom: 30rpx;
}

.page-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  text-align: center;
}

.tips-box {
  background-color: #fff;
  padding: 20rpx;
  border-radius: 10rpx;
  margin-bottom: 30rpx;
}

.tips-text {
  font-size: 28rpx;
  color: #333;
  line-height: 1.5;
}

/* 修改为单个二维码容器样式 */
.qrcode-single-container {
  display: flex;
  justify-content: center;
  margin-bottom: 30rpx;
}

.qrcode-box {
  width: 100%;
  height: 400rpx;
  background-color: #fff;
  border-radius: 10rpx;
  padding: 30rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.qrcode-title {
  font-size: 32rpx;
  color: #333;
  margin-bottom: 30rpx;
  text-align: center;
}

.qrcode-image {
  // width: 300rpx;
  // height: 400rpx;
  // margin-bottom: 30rpx;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.qrcode-company {
  font-size: 28rpx;
  color: #666;
  text-align: center;
}

.save-btn {
  background-color: #FFC107;
  color: #333;
  font-size: 32rpx;
  text-align: center;
  padding: 20rpx 0;
  border-radius: 10rpx;
  margin-bottom: 30rpx;
}

.auth-status-container {
  background-color: #fff;
  border-radius: 10rpx;
  padding: 20rpx;
  margin-bottom: 30rpx;
}

.auth-status-item {
  margin-bottom: 20rpx;
}

.auth-status-item:last-child {
  margin-bottom: 0;
}

.auth-status-label {
  font-size: 28rpx;
  color: #333;
  margin-bottom: 10rpx;
}

.auth-status-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 26rpx;
  color: #666;
}

.auth-btn {
  background-color: #4CAF50;
  color: #fff;
  padding: 10rpx 30rpx;
  border-radius: 30rpx;
  font-size: 24rpx;
}

.back-btn {
  background-color: #FF9800;
  color: #fff;
  font-size: 32rpx;
  text-align: center;
  padding: 20rpx 0;
  border-radius: 10rpx;
}
</style>