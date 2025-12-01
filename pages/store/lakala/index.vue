<template>
  <view class="lakala-container">
    <!-- 步骤1：填写店铺资料 -->
    <view class="step-item">
      <view class="step-header">
        <view class="step-title">步骤1</view>
        <view :class="['step-status', getStatusClass(step1.status)]">{{ step1.statusText }}</view>
      </view>
      <view class="step-content">{{ step1.title }}</view>
      
      <!-- 操作按钮 -->
      <view class="action-button" @click="handleStep1Action">
        {{ step1.actionText }}
      </view>
    </view>
    
    <!-- 步骤2：绑卡验证 -->
    <view class="step-item">
      <view class="step-header">
        <view class="step-title">步骤2</view>
        <view :class="['step-status', getStatusClass(step2.status)]">{{ step2.statusText }}</view>
      </view>
      <view class="step-content">{{ step2.title }}</view>
      
      <!-- 操作按钮 -->
      <view class="action-button" @click="handleStep2Action">
        {{ step2.actionText }}
      </view>
    </view>
    
    <!-- 步骤3：签署收款合同 -->
    <view class="step-item">
      <view class="step-header">
        <view class="step-title">步骤3</view>
        <view :class="['step-status', getStatusClass(step3.status)]">{{ step3.statusText }}</view>
      </view>
      <view class="step-content">{{ step3.title }}</view>
      
      <!-- 额外操作按钮，如修改银行卡 -->
      <view class="extra-actions" v-if="step3.extraAction">
        <text class="extra-action-text" @click="handleStep3ExtraAction">{{ step3.extraAction }}</text>
      </view>
      
      <!-- 操作按钮 -->
      <view :class="['action-button', step3.actionType === 'sign' ? 'sign-button' : '']" @click="handleStep3Action">
        {{ step3.actionText }}
      </view>
    </view>
    
    <!-- 步骤4：分账关系绑定-->
    <view class="step-item">
      <view class="step-header">
        <view class="step-title">步骤4</view>
        <view :class="['step-status', getStatusClass(step4.status)]">{{ step4.statusText }}</view>
      </view>
      <view class="step-content">{{ step4.title }}</view>
      
      <!-- 操作按钮 -->
      <view class="action-button" @click="handleStep4Action">
        {{ step4.actionText }}
      </view>
    </view>
    
    <!-- 步骤5：微信支付宝绑定-->
    <view class="step-item">
      <view class="step-header">
        <view class="step-title">步骤5</view>
        <!-- 注意这里使用了 step5 的状态 -->
        <view :class="['step-status', getStatusClass(step5.status)]">{{ step5.statusText }}</view>
      </view>
      <view class="step-content">{{ step5.title }}</view>
      
      <!-- 操作按钮，注意调用 handleStep5Action -->
      <view class="action-button" @click="handleStep5Action">
        {{ step5.actionText }}
      </view>
    </view>
    
    <!-- 底部提示信息 -->
    <!-- <view class="bottom-tip" v-if="bottomTip">
      {{ bottomTip }}
    </view> -->
  </view>
</template>

<script>
import { getStatus } from '@/api/store'
export default {
  data() {
    return {
      showForm: false,
      currentStep: null,
      // 将原来的stepList拆分为单独的步骤对象
      step1: {
        title: '签约合同',
        status: 'pending',
        statusText: '未申请',
        actionText: '去填写',
        actionType: 'view',
        path: '/pages/store/lakala/shop-info'
      },
      step2: {
        title: '商户进件',
        status: 'pending',
        statusText: '未申请',
        actionText: '去填写',
        actionType: 'view',
        path: '/pages/store/lakala/shop-apply'
      },
      step3: {
        title: '分账业务开通',
        status: 'pending',
        statusText: '未申请',
        actionText: '去申请',
        actionType: 'sign',
        path: '/pages/store/lakala/contract',
        extraAction: null
      },
      step4: {
        title: '分账关系绑定',
        status: 'pending',
        statusText: '未绑定',
        actionText: '去绑定',
        actionType: 'view',
        path: '/pages/store/lakala/verify'
      },
      // 新增步骤5的数据对象
      step5: {
        title: '微信支付宝绑定', // 假设的标题
        status: 'pending',      // 初始状态
        statusText: '未绑定',    // 初始状态文本
        actionText: '去绑定',    // 初始按钮文本
        actionType: 'view',     // 按钮类型
        path: '/pages/store/lakala/payment-bind' // 假设的跳转路径
      },
      // bottomTip: '完成以上步骤自动切换支付通道'
    }
  },
  onLoad() {
    this.getStatus()
  },
  onShow() {
    this.getStatus()
  },
  methods: {
    // 获取状态
    async getStatus() {
      try {
        const res = await getStatus()
        console.log(res);
        
        if (res.status === 200 && res.data) {
          // 根据返回的状态更新步骤状态
          this.updateStepStatus(res.data);
        }
      } catch (error) {
        console.error('获取状态失败', error);
        uni.showToast({
          title: '获取状态失败',
          icon: 'none'
        });
      }
    },
    
    // 更新步骤状态
    updateStepStatus(statusData) {
      // 更新步骤1状态
      if (statusData.status_1 !== undefined) {
        const status1 = parseInt(statusData.status_1);
        this.updateStep1Status(status1);
      }
      
      // 更新步骤2状态
      if (statusData.status_2 !== undefined) {
        const status2 = parseInt(statusData.status_2);
        this.updateStep2Status(status2);
      }
      
      // 更新步骤3状态
      if (statusData.status_3 !== undefined) {
        const status3 = parseInt(statusData.status_3);
        this.updateStep3Status(status3);
      }
      
      // 更新步骤4状态
      if (statusData.status_4 !== undefined) {
        const status4 = parseInt(statusData.status_4);
        this.updateStep4Status(status4);
      }
      
      // 新增：更新步骤5状态
      if (statusData.status_5 !== undefined) {
        const status5 = parseInt(statusData.status_5);
        this.updateStep5Status(status5); // 调用新的处理函数
      }
    },
    
    // 更新步骤1状态
    updateStep1Status(status) {
      switch(status) {
        case 0: // 未提交
          this.step1.status = 'pending';
          this.step1.statusText = '未签约'; // 更清晰的状态文本
          this.step1.actionText = '去签约';
          break;
        case 1: // 已提交 (审核中)
          this.step1.status = 'processing';
          this.step1.statusText = '审核中'; // 使用“审核中”更符合用户感知
          this.step1.actionText = '查看';
          break;
        case 2: // 审核通过
          this.step1.status = 'passed';
          this.step1.statusText = '审核通过';
          this.step1.actionText = '查看';
          break;
        case 3: // 审核驳回
          this.step1.status = 'failed';
          this.step1.statusText = '审核驳回';
          this.step1.actionText = '重新填写';
          break;
      }
    },
    
    // 更新步骤2状态
    updateStep2Status(status) {
      switch(status) {
        case 0: // 未提交
          this.step2.status = 'pending';
          this.step2.statusText = '未申请';
          this.step2.actionText = '去申请'; // 对应步骤标题“商户入驻”
          break;
        case 1: // 已提交 (审核中)
          this.step2.status = 'processing';
          this.step2.statusText = '审核中'; // 使用“审核中”
          this.step2.actionText = '查看';
          break;
        case 2: // 审核通过
          this.step2.status = 'passed';
          this.step2.statusText = '审核通过';
          this.step2.actionText = '查看';
          break;
        case 3: // 审核驳回
          this.step2.status = 'failed';
          this.step2.statusText = '审核驳回';
          this.step2.actionText = '重新申请'; // 对应“去申请”
          break;
      }
    },
    
    // 更新步骤3状态
    updateStep3Status(status) {
      switch(status) {
        case 0: // 未提交
          this.step3.status = 'pending';
          this.step3.statusText = '未开通'; // 对应步骤标题“分账业务开通”
          this.step3.actionText = '去开通'; // 对应“未开通”
          this.step3.actionType = 'sign'; // 保留 sign 类型，可能涉及签约操作
          this.step3.extraAction = null;
          break;
        case 1: // 已提交 (审核中)
          this.step3.status = 'processing';
          this.step3.statusText = '审核中'; // 使用“审核中”
          this.step3.actionText = '查看';
          this.step3.actionType = 'view';
          this.step3.extraAction = null;
          break;
        case 2: // 审核通过
          this.step3.status = 'passed';
          this.step3.statusText = '已开通'; // 使用“已开通”更直观
          this.step3.actionText = '查看';
          this.step3.actionType = 'view';
          this.step3.extraAction = '修改银行卡'; // 保留修改银行卡操作
          break;
        case 3: // 审核驳回
          this.step3.status = 'failed';
          this.step3.statusText = '审核驳回';
          this.step3.actionText = '重新开通'; // 对应“去开通”
          this.step3.actionType = 'sign'; // 保留 sign 类型
          this.step3.extraAction = null;
          break;
      }
    },
    
    // 更新步骤4状态
    updateStep4Status(status) {
      switch(status) {
        case 0: // 未提交
          this.step4.status = 'pending';
          this.step4.statusText = '未绑定'; // 对应步骤标题“分账关系绑定”
          this.step4.actionText = '去绑定'; // 对应“未绑定”
          break;
        case 1: // 已提交 (审核中)
          this.step4.status = 'processing';
          this.step4.statusText = '审核中'; // 使用“审核中”
          this.step4.actionText = '查看';
          break;
        case 2: // 审核通过
          this.step4.status = 'passed';
          this.step4.statusText = '已绑定'; // 使用“已绑定”更直观
          this.step4.actionText = '查看';
          break;
        case 3: // 审核驳回
          this.step4.status = 'failed';
          this.step4.statusText = '审核驳回';
          this.step4.actionText = '重新绑定'; // 对应“去绑定”
          break;
      }
    },
    
    // 新增：更新步骤5状态
    updateStep5Status(status) {
      switch(status) {
        case 0: // 未提交/未绑定
          this.step5.status = 'pending';
          this.step5.statusText = '未认证'; // 对应步骤标题
          this.step5.actionText = '去绑定'; // 对应“未绑定”
          break;
        case 1: // 已提交 (已认证) - 根据实际业务调整
          this.step5.status = 'passed'; // 或者 'passed' 如果绑定是即时的
          this.step5.statusText = '已认证'; // 或者 '已绑定'
          this.step5.actionText = '查看'; // 或者 '已绑定'
          break;
      }
    },
    
    // 获取状态对应的样式类
    getStatusClass(status) {
      const classMap = {
        'passed': 'status-passed',
        'completed': 'status-completed',
        'signed': 'status-signed',
        'verified': 'status-verified',
        'pending': 'status-pending',
        'processing': 'status-pending',
        'failed': 'status-failed'
      }
      return classMap[status] || ''
    },
    
    // 处理步骤1按钮点击
    handleStep1Action() {
      const status = this.step1.status;
      let url = this.step1.path;
      
      // 根据状态添加不同的参数
      if (status === 'passed' ) {
        // 查看模式
        // || status === 'processing'
        url += '?mode=view';
      } else if (status === 'failed' || status === 'processing') {
        // 编辑模式
        url += '?mode=edit';
      }
      
      uni.navigateTo({ url });
    },
    
    // 处理步骤2按钮点击
    handleStep2Action() {
      const status = this.step2.status;
      let url = this.step2.path;
      console.log('步骤2跳转' ,url);
      
      // 根据状态添加不同的参数
      if (status === 'passed' || status === 'processing') {
        // 查看模式
        url += '?mode=view';
      } else if (status === 'failed') {
        // 编辑模式
        url += '?mode=edit';
      }
      
      uni.navigateTo({ url });
    },
    
    // 处理步骤3按钮点击
    handleStep3Action() {
      const status = this.step3.status;
      let url = this.step3.path;
      
      // 根据状态添加不同的参数
      if (status === 'passed' || status === 'processing') {
        // 查看模式
        url += '?mode=view';
      } else if (status === 'failed') {
        // 编辑模式
        url += '?mode=edit';
      }
      
      uni.navigateTo({ url });
    },
    
    // 处理步骤4按钮点击
    handleStep4Action() {
      const status = this.step4.status;
      let url = this.step4.path;
      
      // 根据状态添加不同的参数
      if (status === 'passed' || status === 'processing') {
        // 查看模式
        url += '?mode=view';
      } else if (status === 'failed') {
        // 编辑模式
        url += '?mode=edit';
      }
      
      uni.navigateTo({ url });
    },
    
    // 新增：处理步骤5按钮点击
    handleStep5Action() {
      const status = this.step5.status;
      let url = this.step5.path; // 使用 step5 的路径
      
      // 根据状态添加不同的参数 (如果需要区分查看/编辑模式)
      if (status === 'passed' || status === 'processing') {
        // 查看模式 (根据实际业务调整)
        url += '?mode=view';
      } else if (status === 'failed') {
        // 编辑模式 (根据实际业务调整)
        url += '?mode=edit';
      }
      // 如果没有区分模式的需求，可以直接跳转
      // uni.navigateTo({ url });
      
      uni.navigateTo({ url });
    },
    
    // 处理步骤3额外操作
    handleStep3ExtraAction() {
      if (this.step3.extraAction === '修改银行卡') {
        uni.navigateTo({
          url: '/pages/store/lakala/edit-bank-card'
        });
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.lakala-container {
  padding: 20rpx;
  background-color: #f5f5f5;
}

.step-item {
  background-color: #ffffff;
  border-radius: 8rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
}

.step-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10rpx;
}

.step-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
}

.step-status {
  font-size: 24rpx;
  padding: 4rpx 12rpx;
  border-radius: 20rpx;
}

.status-passed {
  background-color: #e8f7e4;
  color: #67c23a;
}

.status-completed {
  background-color: #e8f7e4;
  color: #67c23a;
}

.status-signed {
  background-color: #e8f7e4;
  color: #67c23a;
}

.status-verified {
  background-color: #e8f7e4;
  color: #67c23a;
}

.status-pending {
  background-color: #fdf6ec;
  color: #e6a23c;
}

.status-failed {
  background-color: #fef0f0;
  color: #f56c6c;
}

.step-content {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 20rpx;
}

.extra-actions {
  text-align: right;
  margin-bottom: 10rpx;
}

.extra-action-text {
  font-size: 24rpx;
  color: #f56c6c;
}

.action-button {
  height: 80rpx;
  line-height: 80rpx;
  text-align: center;
  background-color: #ffbb00;
  color: #ffffff;
  font-size: 28rpx;
  border-radius: 8rpx;
}

.sign-button {
  background-color: #ffbb00;
}

.bottom-tip {
  font-size: 24rpx;
  color: #999;
  text-align: center;
  margin-top: 20rpx;
}
</style>