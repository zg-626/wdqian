<template>
  <view class="shop-info-container">
    <!-- <u-navbar title="填写商户信息" :autoBack="true" bgColor="#3c9cff"></u-navbar> -->
    
    <scroll-view scroll-y class="content" :style="{height: scrollHeight + 'px'}">
      <view class="info-section">
        <!-- <view class="section-header">
          <view class="section-icon">
            <u-icon name="home" color="#3c9cff" size="22"></u-icon>
          </view>
          <view class="section-title">基本信息</view>
        </view> -->
        <view class="form-item">
          <text class="item-label required">商户名称</text>
          <u-input v-model="shopInfo.A1" placeholder="请输入商户名称" border="bottom" 	 :disabled="isViewMode"  :adjustPosition="false"/>
        </view>
        <view class="form-item">
          <text class="item-label required">商户类型</text>
          <u-radio-group v-model="shopInfo.merchant_type" placement="row" :disabled="isViewMode">
            <u-radio activeColor="#3c9cff" label="小微商户" :name="0"></u-radio>
            <u-radio activeColor="#3c9cff" label="企业" :name="1"></u-radio>
          </u-radio-group>
        </view>
        <view class="form-item">
          <text class="item-label required">对外经营名称</text>
          <u-input v-model="shopInfo.B10" placeholder="请输入对外经营名称" border="bottom" :disabled="isViewMode"  :adjustPosition="false"/>
        </view>
        <view class="form-item">
          <text class="item-label required">主营业务</text>
          <u-input v-model="shopInfo.B9" placeholder="请输入主营业务" border="bottom" :disabled="isViewMode"  :adjustPosition="false"/>
        </view>
        <view class="form-item">
          <text class="item-label required">商户注册时间</text>
          <view class="date-picker">
            <u-input v-model="shopInfo.B1" placeholder="年份" border="bottom"  :disabled="isViewMode"/>
            <u-input v-model="shopInfo.B2" placeholder="月份" border="bottom"  :disabled="isViewMode"/>
          </view>
        </view>
        <view class="form-item">
          <text class="item-label required">商户所在地</text>
          <u-input v-model="shopInfo.B33" placeholder="请输入商户所在地" border="bottom" :disabled="isViewMode"  :adjustPosition="false"/>
        </view>
        <view class="form-item" v-if="shopInfo.merchant_type == '1'">
          <text class="item-label" :class="{'required': shopInfo.merchant_type == '1'}">营业执照名称</text>
          <u-input v-model="shopInfo.mer_blis_name" placeholder="请输入营业执照名称" border="bottom"  :disabled="isViewMode"  :adjustPosition="false"/>
          <!-- <text v-if="shopInfo.merchant_type == '1'" class="field-tip">企业商户必填</text> -->
        </view>
        <view class="form-item" v-if="shopInfo.merchant_type == '1'">
          <text class="item-label" :class="{'required': shopInfo.merchant_type == '1'}">营业执照号</text>
          <u-input v-model="shopInfo.mer_blis" placeholder="请输入营业执照号" border="bottom"  :disabled="isViewMode"  :adjustPosition="false"/>
          <!-- <text v-if="shopInfo.merchant_type == '1'" class="field-tip">企业商户必填</text> -->
        </view>
      </view>
      
      <view class="info-section">
        <view class="section-header">
          <view class="section-icon">
            <u-icon name="account" color="#3c9cff" size="22" ></u-icon>
          </view>
          <view class="section-title">法人信息</view>
        </view>
        <view class="form-item">
          <text class="item-label required">法人姓名</text>
          <u-input v-model="shopInfo.B24" placeholder="请输入法人姓名" border="bottom"   :disabled="isViewMode"/>
        </view>
        <view class="form-item">
          <text class="item-label required">法人证件号码</text>
          <u-input v-model="shopInfo.B25" placeholder="请输入法人证件号码" border="bottom"  :disabled="isViewMode"/>
        </view>
        <view class="form-item">
          <text class="item-label required">法人手机号码</text>
          <u-input v-model="shopInfo.B26" placeholder="请输入法人手机号码" border="bottom"  :disabled="isViewMode"/>
        </view>
      </view>
      
      <view class="info-section">
        <view class="section-header">
          <view class="section-icon">
            <u-icon name="account-fill" color="#3c9cff" size="22"></u-icon>
          </view>
          <view class="section-title">经营者信息</view>
        </view>
        <view class="form-item">
          <text class="item-label required">经营者姓名</text>
          <u-input v-model="shopInfo.cert_name" placeholder="请输入经营者姓名" border="bottom"  :disabled="isViewMode"  :adjustPosition="false"/>
        </view>
        <view class="form-item">
          <text class="item-label required">经营者证件号码</text>
          <u-input v-model="shopInfo.cert_no" placeholder="请输入经营者证件号码" border="bottom"  :disabled="isViewMode"  :adjustPosition="false"/>
        </view>
      </view>
      
      <view class="info-section">
        <view class="section-header">
          <view class="section-icon">
            <u-icon name="rmb-circle" color="#3c9cff" size="22"></u-icon>
          </view>
          <view class="section-title">结算信息</view>
        </view>
        <view class="form-item" v-if="shopInfo.merchant_type == '1'">
          <text class="item-label required">企业/经营者结算卡性质</text>
          <u-radio-group v-model="shopInfo.acct_type_code" placement="row"  :disabled="isViewMode">
            <u-radio activeColor="#3c9cff" label="对公" name="57"></u-radio>
            <u-radio activeColor="#3c9cff" label="对私" name="58"></u-radio>
          </u-radio-group>
        </view>
        <view class="form-item">
          <text class="item-label required">开户行</text>
          <u-input v-model="shopInfo.B19" placeholder="请输入开户行" border="bottom"  :disabled="isViewMode"  :adjustPosition="false"/>
        </view>
        <view class="form-item" v-if="shopInfo.acct_type_code === '57'">
          <text class="item-label" :class="{'required': shopInfo.acct_type_code === '57'}">企业/经营者结算开户行名称</text>
          <u-input v-model="shopInfo.openning_bank_name" placeholder="请输入企业/经营者结算开户行名称" border="bottom"  :disabled="isViewMode"  :adjustPosition="false"/>
        
        </view>
        <view class="form-item"v-if="shopInfo.acct_type_code === '57'">
          <text class="item-label" :class="{'required': shopInfo.acct_type_code === '57'}">企业/经营者结算开户行号</text>
          <u-input v-model="shopInfo.openning_bank_code" placeholder="请输入企业/经营者结算开户行号" border="bottom"  :disabled="isViewMode"  :adjustPosition="false"/>
         
        </view>
        <view class="form-item">
          <text class="item-label required">企业对公账号</text>
          <u-input v-model="shopInfo.acct_no" placeholder="请输入企业对公账号" border="bottom"  :disabled="isViewMode"/>
        </view>
        <view class="form-item">
          <text class="item-label required">银行卡号</text>
          <u-input v-model="shopInfo.B20" placeholder="请输银行卡号" border="bottom"  :disabled="isViewMode"  :adjustPosition="false"/>
        </view>
        <view class="form-item">
          <text class="item-label required">银行卡名称</text>
          <u-input v-model="shopInfo.acct_name" placeholder="请输入银行卡名称" border="bottom"  :disabled="isViewMode"  :adjustPosition="false"/>
        </view>
      
      </view>
      
      <view class="info-section">
        <view class="section-header">
          <view class="section-icon">
            <u-icon name="man-add" color="#3c9cff" size="22"></u-icon>
          </view>
          <view class="section-title">经办人信息</view>
        </view>
        <view class="form-item">
          <text class="item-label required">是否启用经办人</text>
          <u-radio-group v-model="shopInfo.agent_tag" placement="row"  :disabled="isViewMode">
            <u-radio activeColor="#3c9cff" label="不启用" :name="0"></u-radio>
            <u-radio activeColor="#3c9cff" label="启用" :name="1"></u-radio>
          </u-radio-group>
        </view>
        <view v-if="shopInfo.agent_tag == '1'">
          <view class="form-item">
            <text class="item-label required">经办人姓名</text>
            <u-input v-model="shopInfo.agent_name" placeholder="请输入经办人姓名" border="bottom"  :disabled="isViewMode"/>
          </view>
          <view class="form-item">
            <text class="item-label required">经办人证件号</text>
            <u-input v-model="shopInfo.agent_cert_no" placeholder="请输入经办人证件号" border="bottom"  :disabled="isViewMode"/>
          </view>
          <view class="form-item">
            <text class="item-label required">授权委托书</text>
            <view class="upload-container"  :disabled="isViewMode">
            
              <view class="upload">
                <view class="pictrue" v-for="(item, index) in authorizationPics" :key="index" :data-index="index"
                  @click="getPhotoClickIdx(index, 'authorization')">
                  <image :src="item"></image>
                  <text class="iconfont icon-guanbi1" @click.stop="delPic(index, 'authorization')"></text>
                </view>
                <view class="pictrue acea-row row-center-wrapper row-column" @click="uploadPic('authorization')"
                  v-if="authorizationPics.length < 1">
                  <text class="iconfont icon-icon25201"></text>
                  <view>上传图片</view>
                </view>
              </view>
              <text class="upload-tip">请上传授权委托书照片</text>
            </view>
          </view>
        </view>
      </view>
      
      <view class="info-section">
        <view class="section-header">
          <view class="section-icon">
            <u-icon name="phone" color="#3c9cff" size="22"></u-icon>
          </view>
          <view class="section-title">联系人信息</view>
        </view>
        <view class="form-item">
          <text class="item-label required">联系人姓名</text>
          <u-input v-model="shopInfo.B27" placeholder="请输入联系人姓名" border="bottom"  :disabled="isViewMode"/>
        </view>
        <view class="form-item">
          <text class="item-label required">联系人证件号</text>
          <u-input v-model="shopInfo.B29" placeholder="请输入联系人证件号" border="bottom"  :disabled="isViewMode"/>
        </view>
        <view class="form-item">
          <text class="item-label required">联系人邮箱</text>
          <u-input v-model="shopInfo.B28" placeholder="请输入联系人邮箱" border="bottom"  :disabled="isViewMode"/>
        </view>
        <view class="form-item">
          <text class="item-label required">联系人手机号</text>
          <u-input v-model="shopInfo.B30" placeholder="请输入联系人手机号" border="bottom" :disabled="isViewMode"  :adjustPosition="false"/>
        </view>
        <view class="form-item">
          <text class="item-label required">签约手机号</text>
          <u-input v-model="shopInfo.ec_mobile" placeholder="请输入签约手机号" border="bottom" :disabled="isViewMode"  :adjustPosition="false"/>
        </view>
      </view>
      
      <view class="submit-section" v-if="!isViewMode">
        <u-button type="primary" @click="submitForm" :customStyle="{backgroundColor: '#3c9cff', borderRadius: '40rpx'}">提交</u-button>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import {createFist,getIntentionInfo} from '@/api/store'
export default {
  data() {
    return {
      scrollHeight: 0,
      fileList: [],
      authorizationPics: [], // 授权委托书图片数组
      isViewMode: false, // 是否为查看模式
      shopInfo: {
        merchant_type: "", 
        cert_name: "", 
        cert_no: "", 
        ec_mobile: "", 
        acct_type_code: "58", 
        acct_no: "", 
        acct_name: "", 
        agent_tag: "0", 
        agent_name: "", 
        agent_cert_no: "", 
        agent_file_path: "", 
        A1: "", 
        B1: "", 
        B2: "", 
        B9: "", 
        B10: "", 
        B19: "", 
        B20: "", 
        B24: "", 
        B25: "", 
        B26: "", 
        B27: "", 
        B28: "", 
        B29: "", 
        B30: "", 
        B33: "", 
        mer_blis_name: "", 
        mer_blis: "", 
        openning_bank_code: "", 
        openning_bank_name: "" 
      }
    }
  },
  onLoad(options) {
    // 如果是编辑模式，可以从API获取商户信息
    console.log(options);
    
    if (options.mode === 'edit') {
      this.getShopInfo();
    } else if(options.mode === 'view') {
      console.log('查看模式');
      this.isViewMode = true; // 设置为查看模式
      this.getShopInfo();
    }
    
    // 获取系统信息设置滚动区域高度
    this.setScrollHeight();
  },
  onReady() {
    // 页面渲染完成后再次设置高度，确保准确
    this.setScrollHeight();
  },
  onShow() {
    // 页面显示时再次设置高度，处理从其他页面返回的情况
    this.setScrollHeight();
  },
  methods: {
    // 设置滚动区域高度
    setScrollHeight() {
      const that = this;
      uni.getSystemInfo({
        success(res) {
          // 设置滚动区域高度为屏幕高度
          that.scrollHeight = res.windowHeight;
        }
      });
    },
    getShopInfo() {
      console.log('获取商户信息');
      
      // let setp = 1
      getIntentionInfo({step:1}).then(res => {
        // console.log(res);
        this.shopInfo = res.data; 
        
      })
    },
    
    // 图片预览方法
    getPhotoClickIdx(index, type) {
     
      
      let list = this.authorizationPics;
      if (list && list.length > 0) {
        uni.previewImage({
          current: list[index],
          urls: list
        });
      }
    },
    
    // 上传图片方法
    uploadPic(type) {
      if (this.isViewMode) return;
      let that = this;
      that.$util.uploadImageOne('upload/image', function (res) {
        if (type === 'authorization') {
          that.authorizationPics.push(res.data.path);
          that.$set(that, 'authorizationPics', that.authorizationPics);
          // 同时更新shopInfo中的agent_file_path
          that.shopInfo.agent_file_path = res.data.path;
        }
      });
    },
    
    // 删除图片方法
    delPic(index, type) {
      if (this.isViewMode) return;
      if (type === 'authorization') {
        this.authorizationPics.splice(index, 1);
        this.$set(this, 'authorizationPics', this.authorizationPics);
        // 同时清空shopInfo中的agent_file_path
        this.shopInfo.agent_file_path = '';
      }
    },
    
    // 上传文件后的回调 - 保留原有方法，但不再使用
    afterRead(event) {
      const { file } = event.detail;
      // 此处可以调用上传API
      // this.$api.uploadFile(file).then(res => {
      //   this.shopInfo.agent_file_path = res.data.path;
      //   this.fileList.push({
      //     url: res.data.path,
      //     status: 'success',
      //     message: '上传成功'
      //   });
      // });
      
      // 模拟上传成功
      uni.showLoading({
        title: '上传中...'
      });
      
      setTimeout(() => {
        uni.hideLoading();
        this.shopInfo.agent_file_path = '/upload/file.jpg';
        this.fileList.push({
          url: file.url,
          status: 'success',
          message: '上传成功'
        });
        
        uni.showToast({
          title: '上传成功',
          icon: 'success'
        });
      }, 1000);
    },
    
    // 删除图片 - 保留原有方法，但不再使用
    deletePic(event) {
      this.fileList.splice(event.index, 1);
      this.shopInfo.agent_file_path = '';
    },
    
    // 提交表单
    submitForm() {
      // 表单验证
      if (!this.validateForm()) {
        return;
      }
      
      // 提交表单数据
      uni.showLoading({
        title: '提交中...'
      });
      
      // 确保授权委托书图片路径已正确设置
      if (this.shopInfo.agent_tag === '1' && this.authorizationPics.length > 0) {
        this.shopInfo.agent_file_path = this.authorizationPics[0];
      }
      
      createFist(this.shopInfo).then(res => {
        uni.hideLoading();
        uni.showToast({
          title: '提交成功',
          icon: 'success'
        });
        console.log(res ,'提交成功');
        
        // 处理返回的数据并跳转
        if (res.data && res.data.resultUrl) {
          // 显示签约提示弹窗
          uni.showModal({
            title: '提示',
            content: '商户信息提交成功，请前往签约页面完成签约',
            confirmText: '去签约',
            cancelText: '取消',
            success: function(modalRes) {
              if (modalRes.confirm) {
                // 用户点击"去签约"，跳转到签约页面
                console.log('用户点击去签约' + res.data.resultUrl);
                
                uni.redirectTo({
                  // url: '/pages/webview/webview?url=' + encodeURIComponent(res.data.resultUrl)
                  url:'/pages/annex/web_view/index?url=' + encodeURIComponent(res.data.resultUrl)
                }); 
              } else {
                // 用户点击"稍后签约"，返回上一页
                uni.navigateBack();
              }
            }
          });
        } else {
          // 如果没有返回跳转链接，则返回上一页
          setTimeout(() => {
            uni.navigateBack();
          }, 1500);
        }
      }).catch(err => {
        uni.hideLoading();
        // console.log(err.data.message);
        // console.log(err.data);
        
        uni.showToast({
          title: err || '提交失败',
          icon: 'none'
        });
      });
    },
    
    // 表单验证
    validateForm() {
      // 基本信息验证
      if (!this.shopInfo.A1) {
        uni.showToast({
          title: '请输入商户名称',
          icon: 'none'
        });
        return false;
      }
      
      if (!this.shopInfo.merchant_type) {
        uni.showToast({
          title: '请选择商户类型',
          icon: 'none'
        });
        return false;
      }
      
      // 非小微商户（企业）必填项验证
      if (this.shopInfo.merchant_type === '1') {
        if (!this.shopInfo.mer_blis_name) {
          uni.showToast({
            title: '请输入营业执照名称',
            icon: 'none'
          });
          return false;
        }
        
        if (!this.shopInfo.mer_blis) {
          uni.showToast({
            title: '请输入营业执照号',
            icon: 'none'
          });
          return false;
        }
      }
      
      // 法人信息验证
      if (!this.shopInfo.B24) {
        uni.showToast({
          title: '请输入法人姓名',
          icon: 'none'
        });
        return false;
      }
      
      if (!this.shopInfo.B25) {
        uni.showToast({
          title: '请输入证件号码',
          icon: 'none'
        });
        return false;
      }
      
      // 结算信息验证
      if (!this.shopInfo.acct_type_code) {
        uni.showToast({
          title: '请选择结算卡性质',
          icon: 'none'
        });
        return false;
      }
      
      // 对公结算卡必填项验证
      if (this.shopInfo.acct_type_code === '57') {
        if (!this.shopInfo.openning_bank_name) {
          uni.showToast({
            title: '请输入企业/经营者结算开户行名称',
            icon: 'none'
          });
          return false;
        }
        
        if (!this.shopInfo.openning_bank_code) {
          uni.showToast({
            title: '请输入企业/经营者结算开户行号',
            icon: 'none'
          });
          return false;
        }
      }
      
      if (!this.shopInfo.B19) {
        uni.showToast({
          title: '请输入开户行',
          icon: 'none'
        });
        return false;
      }
      
      if (!this.shopInfo.B20) {
        uni.showToast({
          title: '请输入结算账号',
          icon: 'none'
        });
        return false;
      }
      
      if (!this.shopInfo.acct_name) {
        uni.showToast({
          title: '请输入结算卡名称',
          icon: 'none'
        });
        return false;
      }
      
      if (!this.shopInfo.acct_no) {
        uni.showToast({
          title: '请输入结算卡号',
          icon: 'none'
        });
        return false;
      }
      
      // 经办人信息验证
      if (this.shopInfo.agent_tag === '1') {
        if (!this.shopInfo.agent_name) {
          uni.showToast({
            title: '请输入经办人姓名',
            icon: 'none'
          });
          return false;
        }
        
        if (!this.shopInfo.agent_cert_no) {
          uni.showToast({
            title: '请输入经办人证件号',
            icon: 'none'
          });
          return false;
        }
        
        if (this.authorizationPics.length === 0) {
          uni.showToast({
            title: '请上传授权委托书',
            icon: 'none'
          });
          return false;
        }
      }
      
      return true;
    }
  }
}
</script>

<style lang="scss" scoped>
.shop-info-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: #f8f8f8;
}

.content {
  flex: 1;
  padding-bottom: 30rpx;
  box-sizing: border-box;
  -webkit-overflow-scrolling: touch; /* 增加iOS滚动流畅度 */
}

.info-section {
  margin: 20rpx;
  padding: 30rpx;
  background-color: #fff;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.section-header {
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
}

.section-icon {
  width: 40rpx;
  height: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 10rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  position: relative;
  padding-bottom: 16rpx;
  border-bottom: 1rpx solid #eee;
  flex: 1;
}

.form-item {
  padding: 24rpx 0;
}

.item-label {
  display: block;
  color: #666;
  font-size: 28rpx;
  margin-bottom: 16rpx;
  font-weight: 500;
}

.required:before {
  content: '*';
  color: #ff5252;
  margin-right: 6rpx;
}

.date-picker {
  display: flex;
  justify-content: space-between;
}

.date-picker .u-input {
  width: 45%;
}

.upload-container {
  margin-top: 10rpx;
}

.upload-tip {
  font-size: 24rpx;
  color: #999;
  margin-top: 10rpx;
  display: block;
}

.submit-section {
  margin: 60rpx 40rpx;
}

::v-deep .u-radio__label {
  color: #666;
}

::v-deep .u-input__input {
  color: #333;
}

::v-deep .u-input__placeholder {
  color: #bbb;
}

.upload {
  display: flex;
  flex-wrap: wrap;
  margin-top: 10rpx;
}

.pictrue {
  width: 160rpx;
  height: 160rpx;
  margin-right: 20rpx;
  margin-bottom: 20rpx;
  position: relative;
  border-radius: 10rpx;
  overflow: hidden;
  background-color: #f7f7f7;
}

.pictrue image {
  width: 100%;
  height: 100%;
}

.pictrue .iconfont {
  position: absolute;
  right: 0;
  top: 0;
  width: 40rpx;
  height: 40rpx;
  background-color: rgba(0, 0, 0, 0.5);
  color: #fff;
  font-size: 30rpx;
  text-align: center;
  line-height: 40rpx;
}

.acea-row {
  display: flex;
}

.row-center-wrapper {
  align-items: center;
  justify-content: center;
}

.row-column {
  flex-direction: column;
}

.pictrue.acea-row {
  border: 1px dashed #ddd;
  color: #999;
  font-size: 24rpx;
}

.pictrue.acea-row .iconfont {
  position: static;
  width: auto;
  height: auto;
  background-color: transparent;
  color: #999;
  font-size: 50rpx;
  margin-bottom: 10rpx;
}

.upload-container {
  margin-top: 10rpx;
}

.upload-tip {
  font-size: 24rpx;
  color: #ff5252;
  margin-top: 6rpx;
  display: block;
}
</style>