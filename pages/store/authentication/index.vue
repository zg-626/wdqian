<template>
  <view class="authentication-container">
    <!-- 顶部导航栏 -->
    <!-- <view class="header">
      <view class="header-title">实名认证</view>
    </view> -->
    
    <!-- 主要内容区域 -->
    <view class="content">
      <!-- 认证图片 -->
      <view class="image-container">
        <image 
          class="auth-image" 
          :src="domain + '/static/img/rz.jpg'" 
          mode="widthFix"
        ></image>
      </view>
      
      <!-- 提示文本 -->
      <view class="tips-container">
        <view class="tips-title">请保存图片，使用微信扫一扫完成实名认证</view>
        <view class="tips-steps">
          <text class="step">1. 点击下方按钮保存二维码图片</text>
          <text class="step">2. 打开微信，使用"扫一扫"功能</text>
          <text class="step">3. 从相册选择刚保存的二维码图片</text>
          <text class="step">4. 按照微信指引完成实名认证</text>
        </view>
      </view>
      
      <!-- 保存按钮 -->
      <view class="button-container">
        <button class="save-button" @click="saveImage">
          <text class="button-icon iconfont icon-download"></text>
          <text class="button-text">保存图片</text>
        </button>
      </view>
    </view>
  </view>
</template>

<script>
import { HTTP_REQUEST_URL } from '@/config/app';

export default {
  data() {
    return {
      imageUrl: '/static/img/rz.jpg',
      domain: HTTP_REQUEST_URL
    }
  },
  methods: {
    // 保存图片方法
    saveImage() {
      uni.showLoading({
        title: '保存中...'
      });
      
      // 确保URL没有双斜杠问题
      const fullUrl = this.domain.endsWith('/') ? 
        this.domain + this.imageUrl.replace(/^\//, '') : 
        this.domain + this.imageUrl;
      
      // 下载图片
      uni.downloadFile({
        url: fullUrl,
        success: (res) => {
          if (res.statusCode === 200) {
            // 尝试使用saveImageToPhotosAlbum保存
            uni.saveImageToPhotosAlbum({
              filePath: res.tempFilePath,
              success: () => {
                uni.hideLoading();
                uni.showToast({
                  title: '图片已保存到相册',
                  icon: 'success'
                });
              },
              fail: (err) => {
                uni.hideLoading();
                // 如果是权限问题，提示用户授权
                if (err.errMsg.indexOf('auth deny') !== -1) {
                  uni.showModal({
                    title: '提示',
                    content: '需要您授权保存图片到相册',
                    confirmText: '去授权',
                    success: (res) => {
                      if (res.confirm) {
                        uni.openSetting();
                      }
                    }
                  });
                } else {
                  // 尝试使用替代方法 - openDocument预览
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
                        //   uni.showToast({
                        //     title: '图片链接已复制，请在浏览器中打开并保存',
                        //     icon: 'none',
                        //     duration: 3000
                        //   });
                        }
                      });
                    }
                  });
                }
              }
            });
          } else {
            uni.hideLoading();
            uni.showToast({
              title: '图片下载失败',
              icon: 'none'
            });
          }
        },
        fail: () => {
          uni.hideLoading();
          uni.showToast({
            title: '图片下载失败',
            icon: 'none'
          });
        }
      });
    }
  }
}
</script>

<style lang="scss" scoped>
.authentication-container {
  min-height: 100vh;
  background-color: #f8f8f8;
  display: flex;
  flex-direction: column;
}

.header {
  height: 90rpx;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  &-title {
    font-size: 34rpx;
    font-weight: 500;
    color: #333333;
  }
}

.content {
  flex: 1;
  padding: 30rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.image-container {
  width: 100%;
  margin-top: 20rpx;
  display: flex;
  justify-content: center;
  
  .auth-image {
    width: 80%;
    border-radius: 16rpx;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  }
}

.tips-container {
  width: 90%;
  margin-top: 40rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
  
  .tips-title {
    font-size: 30rpx;
    font-weight: 500;
    color: #333333;
    text-align: center;
    margin-bottom: 30rpx;
  }
  
  .tips-steps {
    display: flex;
    flex-direction: column;
    
    .step {
      font-size: 28rpx;
      color: #666666;
      margin-bottom: 20rpx;
      position: relative;
      padding-left: 30rpx;
      
      &:before {
        content: '';
        position: absolute;
        left: 0;
        top: 14rpx;
        width: 12rpx;
        height: 12rpx;
        background-color: #07c160;
        border-radius: 50%;
      }
    }
  }
}

.button-container {
  margin-top: 50rpx;
  width: 90%;
  
  .save-button {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 90rpx;
    background-color: #07c160;
    color: #ffffff;
    border-radius: 45rpx;
    font-size: 32rpx;
    font-weight: 500;
    box-shadow: 0 6rpx 20rpx rgba(7, 193, 96, 0.3);
    
    .button-icon {
      margin-right: 10rpx;
      font-size: 36rpx;
    }
    
    .button-text {
      letter-spacing: 2rpx;
    }
  }
}
</style>