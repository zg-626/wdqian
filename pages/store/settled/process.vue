<template>
    <view class="container">
      <!-- 标题 -->
      <view class="header">
        <!-- <text class="title">商家入驻申请</text> -->
        <img :src="domain + '/static/img/office.png'" alt="" style="width: 100%; height: 200rpx;">
      </view>
  
      <!-- 静态步骤展示 -->
      <view class="step-list">
        <view class="step-item" v-for="(step, index) in steps" :key="index">
          <view class="step-number">{{ index + 1 }}</view>
          <view class="step-content">
            <text class="step-title">{{ step.title }}</text>
            <text class="step-desc">{{ step.desc }}</text>
          </view>
        </view>
      </view>
  
      <!-- 协议部分 -->
      <view class="agreement">
        <!-- 勾选框 -->
        <label class="checkbox">
          <u-checkbox-group @change='toggleAgree'>
							<u-checkbox :checked="agree" label="我已阅读并同意"></u-checkbox>
						</u-checkbox-group>
          <!-- <checkbox   iconColor="#fff"  activeBackgroundColor="#07c160" :checked="agree" @click="toggleAgree" /> -->
          <!-- <text>我已阅读并同意</text> -->
        </label>
  
        <!-- 点击查看协议 -->
        <text class="link" @click="getAgreement">《商户入驻协议》</text>
      </view>
  
      <!-- 确认按钮 -->
      <button 
        class="submit-btn" 
        :disabled="!agree"
        @click="handleSubmit"
      >
        我已知晓
      </button>
  
      <!-- 协议弹窗（模态框） -->
      <view v-if="showProtocol" class="protocol-modal">
        <!-- 半透明背景，点击可关闭弹窗 -->
        <view class="modal-overlay" @click="closeProtocol"></view>
  
        <!-- 弹窗主体内容 -->
        <view class="modal-content">
          <!-- 可滚动区域，用于展示协议文本 -->
          <!-- 直接设置固定高度保证内容超出时可滚动 -->
          <scroll-view class="protocol-text" scroll-y style="height:850rpx;">
            <!-- 使用 jyf-parser 组件来解析和展示 HTML 协议内容 -->
            <jyf-parser :html="protocol" ref="article" :tag-style="tagStyle"></jyf-parser>
          </scroll-view>
    
          <!-- 关闭按钮 -->
          <button class="close-btn" @click="closeProtocol">关闭</button>
        </view>
      </view>
    </view>
  </template>
  
  <script>
  import { getAgreementApi } from "@/api/user";
  import { HTTP_REQUEST_URL } from '@/config/app';
  export default {
    data() {
      return {
        domain: HTTP_REQUEST_URL,
        agree: false,            // 是否勾选协议
        showProtocol: false,     // 协议弹窗显示状态
        protocol: "",            // 协议内容（HTML文本）
        steps: [
          { 
            title: "选择店铺类型",
            desc: "选择您的店铺类型、经营范围、行业" 
          },
          { 
            title: "提供证照资料",
            desc: "提供营业执照、法人信息等资料" 
          },
          { 
            title: "填写店铺信息",
            desc: "提交店铺相关基础信息" 
          },
          { 
            title: "等待审核通过",
            desc: "审批通过并开通线上支付" 
          },
          { 
            title: "完成合同签署",
            desc: "登录完成合同签署及初始设置" 
          },
          { 
            title: "开店成功",
            desc: "" 
          }
        ],
        tagStyle: {
          img: 'width:100%;display:block;'
        },
      };
    },
    methods: {
      // 勾选/取消勾选协议
      toggleAgree() {
        this.agree = !this.agree;
      },
      // 获取协议内容并显示弹窗
      getAgreement() {
        this.showProtocol = true;
        getAgreementApi('sys_intention_agree')
          .then(res => {
            // 假设后端返回的协议内容在 res.data.sys_intention_agree
            this.protocol = res.data.sys_intention_agree;
          })
          .catch(err => {
            console.error(err);
            uni.showToast({
              title: '获取协议失败',
              icon: 'none'
            });
          });
      },
      // 关闭协议弹窗
      closeProtocol() {
        this.showProtocol = false;
      },
      // 提交操作
      handleSubmit() {
        if (!this.agree) {
          uni.showToast({
            title: '请先阅读并同意协议',
            icon: 'none'
          });
          return;
        }
        uni.navigateTo({
          url: '/pages/store/settled/index'
        });
      }
    }
  };
  </script>
  
  <style scoped>
  
  .container {
    padding: 30rpx;
  }
  
  /* 标题 */
  .title {
    font-size: 36rpx;
    font-weight: bold;
    text-align: center;
    display: block;
    margin: 40rpx 0;
    color: #333;
  }
  
  /* 步骤区域 */
  .step-list {
    margin: 50rpx 0;
  }
  
  .step-item {
    display: flex;
    margin-bottom: 40rpx;
    padding: 20rpx;
    background: #f8f8f8;
    border-radius: 16rpx;
  }
  
  .step-number {
    width: 50rpx;
    height: 50rpx;
    line-height: 50rpx;
    text-align: center;
    background: #07c160;
    color: white;
    border-radius: 50%;
    margin-right: 20rpx;
  }
  
  .step-title {
    display: block;
    font-size: 28rpx;
    color: #333;
    margin-bottom: 10rpx;
  }
  
  .step-desc {
    font-size: 24rpx;
    color: #666;
    display: block;
  }
  
  /* 协议勾选与链接 */
  .agreement {
    margin: 60rpx 0 40rpx;
    font-size: 26rpx;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
  
  .checkbox {
    margin-right: 10rpx;
  }
  
  .link {
    color: #07c160;
    margin: 0 8rpx;
  }
  
  /* 按钮 */
  .submit-btn {
    background: #07c160;
    color: white;
    width: 80%;
    border-radius: 50rpx;
    height: 80rpx;
    line-height: 80rpx;
    font-size: 32rpx;
    display: block;
    margin: 0 auto;
  }
  
  /* 按钮禁用时的样式 */
  .submit-btn[disabled] {
    background: #ddd;
    color: #999;
  }
  
  /* 弹窗整体 */
  .protocol-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  /* 半透明背景 */
  .modal-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0,0,0,0.4);
  }
  
  /* 弹窗内容 */
  .modal-content {
    position: relative;
    width: 80%;
    height:1000rpx;
    background-color: #fff;
    border-radius: 10rpx;
    overflow: hidden;
    z-index: 1000;
    display: flex;
    flex-direction: column;
  }
  
  /* 协议文本容器 */
  .protocol-text {
    padding: 20rpx;
    /* 如果不设置固定高度，flex方式可能无法滚动 */
    /* 使用 scroll-view 后，可直接通过 style 设置高度 */
  }
  
  /* 关闭按钮 */
  .close-btn {
    height: 80rpx;
    line-height: 80rpx;
    background-color: #07c160;
    color: #fff;
    text-align: center;
    font-size: 32rpx;
    border: none;
    border-radius: 0;
  }
  </style>
  