<template>
  <view class="contract-container">
    <scroll-view scroll-y :style="{ height: scrollHeight + 'px' }" class="scroll-container">
      <!-- 页面标题 -->
      <view class="page-header">
        <!-- <view class="page-title">三方合同签署</view> -->
      </view>
      
      <!-- 表单内容 -->
      <view class="form-section">
        <view class="form-item">
          <text class="item-label required">联系手机号</text>
          <u-input v-model="formData.mobile" placeholder="请输入联系手机号" border="bottom" />
        </view>
        
        <!-- 分账委托书上传 -->
        <view class="form-item">
          <text class="item-label required">分账委托书</text>
          <view class="upload-container">
            <view class="upload">
              <view class="pictrue" v-for="(item, index) in entrustPics" :key="index" :data-index="index"
                @click="getPhotoClickIdx(index, 'entrust')">
                <image :src="item"></image>
                <text class="iconfont icon-guanbi1" @click.stop="delPic(index, 'entrust')"></text>
              </view>
              <view class="pictrue acea-row row-center-wrapper row-column" @click="uploadPic('entrust')"
                v-if="entrustPics.length < 1">
                <text class="iconfont icon-icon25201"></text>
                <view class="tip">上传图片</view>
              </view>
            </view>
            <text class="upload-tip">请上传分账委托书照片</text>
          </view>
        </view>
        
        <!-- 合同说明 -->
        <view class="contract-info">
          <view class="info-title">合同说明：</view>
          <view class="info-content">
            <text>1. 请确保上传的分账委托书内容真实有效</text>
            <text>2. 上传后将生成三方合同，请妥善保管</text>
            <text>3. 合同生成后将发送至您的手机号</text>
          </view>
        </view>
      </view>
      
      <!-- 提交按钮 -->
      <view class="btn-section">
        <u-button type="primary" @click="submitContract">提交合同</u-button>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { createThree,getIntentionInfo } from '@/api/store';

export default {
  data() {
    return {
      scrollHeight: 0,
      fileIcon: '/static/images/pdf-icon.png', // PDF文件图标
      entrustPics: [], // 分账委托书图片数组
      formData: {
        mobile: '',
        split_entrust_file_path: ''
      }
    };
  },
  onLoad(options) {
    // 获取屏幕高度设置滚动区域
    if (options.mode === 'edit') {
      this.getShopInfo();
    } else if(options.mode === 'view') {
      console.log('查看模式');
      this.isViewMode = true; // 设置为查看模式
      this.getShopInfo();
    }
    const systemInfo = uni.getSystemInfoSync();
    this.scrollHeight = systemInfo.windowHeight;
  },
  methods: {
    getShopInfo() {
      console.log('获取商户信息');
      
      // let setp = 1
      getIntentionInfo({step:3}).then(res => {

        this.formData.mobile = res.data.mobile;
        this.formData.split_entrust_file_path = res.data.split_entrust_file_path;
        // 新增：如果获取到了图片路径，将其添加到 entrustPics 数组以供显示
        if (this.formData.split_entrust_file_path) {
          this.entrustPics = [this.formData.split_entrust_file_path];
        } else {
          this.entrustPics = []; // 确保如果没有路径，数组是空的
        }
        
      })
    },
    // 图片预览方法
    getPhotoClickIdx(index, type) {
      let list = this.entrustPics;
      if (list && list.length > 0) {
        uni.previewImage({
          current: list[index],
          urls: list
        });
      }
    },
    
    // 上传图片方法
    uploadPic(type) {
      let that = this;
      that.$util.uploadImageOne('upload/image', function (res) {
        if (type === 'entrust') {
          that.entrustPics.push(res.data.path);
          that.$set(that, 'entrustPics', that.entrustPics);
          // 同时更新formData中的split_entrust_file_path
          that.formData.split_entrust_file_path = res.data.path;
        }
      });
    },
    
    // 删除图片方法
    delPic(index, type) {
      if (type === 'entrust') {
        this.entrustPics.splice(index, 1);
        this.$set(this, 'entrustPics', this.entrustPics);
        // 同时清空formData中的split_entrust_file_path
        this.formData.split_entrust_file_path = '';
      }
    },
    
    // 上传文件（保留原有方法，但不再使用）
    uploadFile(field) {
      uni.chooseFile({
        count: 1,
        extension: ['.pdf', '.jpg', '.png'],
        success: (res) => {
          const tempFilePath = res.tempFilePaths[0];
          
          // 显示上传中
          uni.showLoading({
            title: '上传中...'
          });
          
          // 上传文件到服务器
          uni.uploadFile({
            url: 'https://offline.lnkj2.com/api/upload/file',
            filePath: tempFilePath,
            name: 'file',
            success: (uploadRes) => {
              const data = JSON.parse(uploadRes.data);
              if (data.status === 200) {
                this.formData[field] = data.data.path;
                uni.showToast({
                  title: '上传成功',
                  icon: 'success'
                });
              } else {
                uni.showToast({
                  title: '上传失败',
                  icon: 'none'
                });
              }
            },
            fail: () => {
              uni.showToast({
                title: '上传失败',
                icon: 'none'
              });
            },
            complete: () => {
              uni.hideLoading();
            }
          });
        }
      });
    },
    
    // 预览文件（保留原有方法，但不再使用）
    previewFile(field) {
      const filePath = this.formData[field];
      if (!filePath) return;
      
      // 根据文件类型处理预览
      if (filePath.endsWith('.pdf')) {
        // PDF预览
        uni.downloadFile({
          url: filePath,
          success: (res) => {
            const tempFilePath = res.tempFilePath;
            uni.openDocument({
              filePath: tempFilePath,
              success: () => {
                console.log('打开文档成功');
              },
              fail: () => {
                uni.showToast({
                  title: '无法预览该文件',
                  icon: 'none'
                });
              }
            });
          },
          fail: () => {
            uni.showToast({
              title: '文件下载失败',
              icon: 'none'
            });
          }
        });
      } else {
        uni.showToast({
          title: '该文件类型不支持预览',
          icon: 'none'
        });
      }
    },
    
    // 删除文件（保留原有方法，但不再使用）
    deleteFile(field) {
      uni.showModal({
        title: '提示',
        content: '确定要删除该文件吗？',
        success: (res) => {
          if (res.confirm) {
            this.formData[field] = '';
            uni.showToast({
              title: '已删除',
              icon: 'success'
            });
          }
        }
      });
    },
    
    // 获取文件名（保留原有方法，但不再使用）
    getFileName(path) {
      if (!path) return '';
      const parts = path.split('/');
      return parts[parts.length - 1];
    },
    
    // 提交合同
    async submitContract() {
      if (!this.formData.mobile) {
        uni.showToast({
          title: '请输入联系手机号',
          icon: 'none'
        });
        return;
      }
      
      if (!this.formData.split_entrust_file_path) {
        uni.showToast({
          title: '请上传分账委托书',
          icon: 'none'
        });
        return;
      }
      
      // 手机号格式验证
      if (!/^1[3-9]\d{9}$/.test(this.formData.mobile)) {
        uni.showToast({
          title: '请输入正确的手机号',
          icon: 'none'
        });
        return;
      }
      
      try {
        uni.showLoading({
          title: '提交中...'
        });
        
        const res = await createThree({
          mobile: this.formData.mobile,
          split_entrust_file_path: this.formData.split_entrust_file_path
        });
        
        uni.hideLoading();
        
        if (res.status === 200) {
          uni.showToast({
            title: '合同提交成功',
            icon: 'success'
          });
          
          // 延迟返回上一页
          setTimeout(() => {
            uni.navigateBack();
          }, 1500);
        } else {
          uni.showToast({
            title: res.message || '提交失败',
            icon: 'none'
          });
        }
      } catch (error) {
        uni.hideLoading();
        uni.showToast({
          title: error ||'提交失败，请稍后重试',
          icon: 'none'
        });
        console.error('提交合同失败:', error);
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.contract-container {
  padding: 20rpx;
  
  .scroll-container {
    width: 100%;
  }
  
  .page-header {
    margin-bottom: 30rpx;
    
    .page-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333;
      text-align: center;
      padding: 20rpx 0;
    }
  }
  
  .form-section {
    background-color: #fff;
    border-radius: 12rpx;
    padding: 20rpx;
    margin-bottom: 30rpx;
    
    .form-item {
      margin-bottom: 30rpx;
      
      .item-label {
        display: block;
        font-size: 28rpx;
        color: #333;
        margin-bottom: 15rpx;
        
        &.required:before {
          content: '*';
          color: #f56c6c;
          margin-right: 4rpx;
        }
      }
      
      .upload-container {
        .upload {
          display: flex;
          flex-wrap: wrap;
          
          .pictrue {
            width: 200rpx;
            height: 200rpx;
            position: relative;
            margin-right: 20rpx;
            margin-bottom: 20rpx;
            
            image {
              width: 100%;
              height: 100%;
              border-radius: 10rpx;
            }
            
            .iconfont {
              // position: absolute;
              // top: -10rpx;
              // right: -10rpx;
              font-size: 40rpx;
              color: #f56c6c;
            }
            .icon-guanbi1{
              position: absolute;
              top: -10rpx;
              right: -10rpx;
            }
            .file-name {
              position: absolute;
              bottom: 0;
              left: 0;
              right: 0;
              background: rgba(0, 0, 0, 0.5);
              color: #fff;
              font-size: 22rpx;
              padding: 4rpx 8rpx;
              text-overflow: ellipsis;
              white-space: nowrap;
              overflow: hidden;
              border-radius: 0 0 10rpx 10rpx;
            }
          }
          
          .acea-row {
            width: 200rpx;
            height: 200rpx;
            border: 1px dashed #dcdee2;
            border-radius: 10rpx;
            background-color: #f7f8fa;
            
            .iconfont {
              font-size: 50rpx;
              color: #999;
              margin-bottom: 10rpx;
            }
            
            
            view {
              font-size: 24rpx;
              color: #999;
            }
          }
        }
        
        .upload-tip {
          font-size: 24rpx;
          color: #999;
          margin-top: 10rpx;
        }
      }
    }
    
    .contract-info {
      margin-top: 40rpx;
      
      .info-title {
        font-size: 28rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 15rpx;
      }
      
      .info-content {
        text {
          display: block;
          font-size: 26rpx;
          color: #666;
          line-height: 1.6;
          margin-bottom: 10rpx;
        }
      }
    }
  }
  
  .btn-section {
    padding: 20rpx 40rpx;
    
    .u-button {
      border-radius: 40rpx;
    }
  }
}
</style>