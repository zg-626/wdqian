<template>
	<view class="real-auth-container" :style="viewColor">
		<view class="auth-header">
	
			<text class="auth-title">实名认证</text>
			<text class="auth-desc">认证后享受更多权益和保障</text>
		</view>
		
		<view class="auth-card">
			<view class="auth-form">
				<view class="form-item">
					<text class="form-label">真实姓名</text>
					<input 
						type='text' 
						name='real_name' 
						placeholder='请输入真实姓名' 
						placeholder-class='input-placeholder' 
						class="form-input"
						v-model="formData.real_name" 
						:disabled="userInfo.status == 1"
					/>
				</view>
				<view class="form-item">
					<text class="form-label">身份证号码</text>
					<input 
						type='text' 
						placeholder='请输入身份证号码' 
						placeholder-class='input-placeholder' 
						class="form-input"
						v-model="formData.id_card" 
						:disabled="userInfo.status == 1"
					/>
				</view>
				
				<view class="status-box" v-if="userInfo.status !== 0">
					<view class="status-icon" :class="{'success': userInfo.status == 1, 'fail': userInfo.status == -1}">
						<text class="iconfont" :class="userInfo.status == 1 ? 'icon-duihao' : 'icon-guanbi'"></text>
					</view>
					<view class="status-text" :class="{'success': userInfo.status == 1, 'fail': userInfo.status == -1}">
						{{ userInfo.status == 1 ? '认证成功' : userInfo.status == -1 ? '认证失败：' + userInfo.message : '' }}
					</view>
				</view>
				
				<button 
					@click="submitAuth" 
					class="submit-btn" 
					:class="{'disabled': !formData.real_name || !formData.id_card}"
					v-if="userInfo.status !== 1"
				>
					{{ userInfo.status == -1 ? '重新认证' : '提交认证' }}
				</button>
			</view>
		</view>
		
		<view class="auth-tips">
			<view class="tips-title">
				<text class="tips-icon iconfont icon-tishi"></text>
				<text>认证须知</text>
			</view>
			<view class="tips-content">
				<text>1. 请确保填写的姓名与身份证保持一致</text>
				<text>2. 认证信息提交后将进行核验，请耐心等待</text>
				<text>3. 认证通过后将无法修改，请认真填写</text>
				<text>4. 如有疑问，请联系客服</text>
			</view>
		</view>
	</view>
</template>

<script>
// +----------------------------------------------------------------------
// | liuniu [ liuniu赋能开发者，助力企业发展 ]
// +----------------------------------------------------------------------
// | Copyright (c) 2015~2024 https://www.liuniukeji.com All rights reserved.
// +----------------------------------------------------------------------
// | Licensed liuniu并不是自由软件，未经许可不能去掉liuniu相关版权
// +----------------------------------------------------------------------
// | Author: liuniu Team <admin@liuniu.com>
// +----------------------------------------------------------------------
import { realAuthInfo, realAuthSubmit } from '@/api/user.js'
import { mapGetters } from "vuex";
import { toLogin } from '@/libs/login.js';

export default {
	data() {
		return {
			userInfo: {
				status: 0,
				real_name: '',
				id_card: '',
				msg: ''
			},
			formData: {
				real_name: '',
				id_card: ''
			}
		};
	},
	computed: mapGetters(['isLogin', 'viewColor', 'keyColor']),
	onLoad() {
		if (this.isLogin) {
			this.getAuthInfo();
		} else {
			toLogin();
		}
	},
	methods: {
		/**
		 * 获取实名认证信息
		 */
		getAuthInfo() {
			let that = this;
			realAuthInfo().then(res => {
				that.userInfo = res.data;
				// 如果已经认证或认证失败，显示原有信息
				if (res.data.status !== 0) {
					that.formData.real_name = res.data.real_name;
					that.formData.id_card = res.data.id_card;
				}
			}).catch(err => {
				uni.showToast({
					title: err,
					icon: 'none',
					duration: 2000
				});
			});
		},
		
		/**
		 * 提交实名认证
		 */
		submitAuth() {
			let that = this;
			
			// 表单验证
			if (!that.formData.real_name) {
				return uni.showToast({
					title: '请输入真实姓名',
					icon: 'none',
					duration: 2000
				});
			}
			
			if (!that.formData.id_card) {
				return uni.showToast({
					title: '请输入身份证号码',
					icon: 'none',
					duration: 2000
				});
			}
			
			// 身份证号码简单验证
			const idCardReg = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
			if (!idCardReg.test(that.formData.id_card)) {
				return uni.showToast({
					title: '身份证号码格式不正确',
					icon: 'none',
					duration: 2000
				});
			}
			
			// 准备提交数据，将id_card映射为identifyNum
			const submitData = {
				real_name: that.formData.real_name,
				id_card: that.formData.id_card // 修改参数名为后端期望的identifyNum
			};
			
			// 提交认证
			realAuthSubmit(submitData).then(res => {
				uni.showToast({
					title: '提交成功',
					icon: 'success',
					duration: 2000
				});
				
				// 提交成功后重新获取认证信息
				setTimeout(() => {
					that.getAuthInfo();
				}, 2000);
			}).catch(err => {
				console.error('认证提交错误:', err);
				
				// 处理特定错误消息
				if (err == '参数非法(identifyNum)') {
					uni.showToast({
						title: '身份证号码格式不正确',
						icon: 'none',
						duration: 2000
					});
				} else {
					uni.showToast({
						title: err.message || '提交失败',
						icon: 'none',
						duration: 2000
					});
				}
			});
		}
	}
}
</script>

<style scoped lang="scss">
.real-auth-container {
	min-height: 100vh;
	background-color: #f5f6fa;
	padding: 30rpx;
}

.auth-header {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 40rpx 0;
	
	.auth-icon {
		width: 120rpx;
		height: 120rpx;
		margin-bottom: 20rpx;
	}
	
	.auth-title {
		font-size: 36rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 10rpx;
	}
	
	.auth-desc {
		font-size: 26rpx;
		color: #999;
	}
}

.auth-card {
	background-color: #fff;
	border-radius: 16rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
	padding: 40rpx 30rpx;
	margin-bottom: 30rpx;
}

.auth-form {
	.form-item {
		margin-bottom: 40rpx;
		
		.form-label {
			display: block;
			font-size: 28rpx;
			color: #333;
			margin-bottom: 16rpx;
			font-weight: 500;
		}
		
		.form-input {
			width: 100%;
			height: 90rpx;
			background-color: #f8f8f8;
			border-radius: 8rpx;
			padding: 0 20rpx;
			font-size: 28rpx;
			color: #333;
			border: 1px solid #eee;
			
			&:disabled {
				background-color: #f5f5f5;
				color: #999;
			}
		}
	}
	
	.input-placeholder {
		color: #c0c4cc;
	}
}

.status-box {
	display: flex;
	align-items: center;
	padding: 20rpx;
	background-color: #f8f8f8;
	border-radius: 8rpx;
	margin-bottom: 40rpx;
	
	.status-icon {
		width: 40rpx;
		height: 40rpx;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 16rpx;
		
		&.success {
			background-color: #07c160;
			color: #fff;
		}
		
		&.fail {
			background-color: #fa3534;
			color: #fff;
		}
		
		.iconfont {
			font-size: 24rpx;
		}
	}
	
	.status-text {
		font-size: 28rpx;
		
		&.success {
			color: #07c160;
		}
		
		&.fail {
			color: #fa3534;
		}
	}
}

.submit-btn {
	width: 100%;
	height: 90rpx;
	line-height: 90rpx;
	text-align: center;
	background: var(--view-theme, #1989fa);
	color: #fff;
	font-size: 32rpx;
	border-radius: 45rpx;
	margin-top: 40rpx;
	font-weight: 500;
	border: none;
	
	&.disabled {
		opacity: 0.6;
	}
	
	&::after {
		border: none;
	}
}

.auth-tips {
	background-color: #fff;
	border-radius: 16rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
	padding: 30rpx;
	
	.tips-title {
		display: flex;
		align-items: center;
		margin-bottom: 20rpx;
		font-size: 28rpx;
		font-weight: 500;
		color: #333;
		
		.tips-icon {
			color: #ff9900;
			margin-right: 10rpx;
			font-size: 32rpx;
		}
	}
	
	.tips-content {
		display: flex;
		flex-direction: column;
		
		text {
			font-size: 26rpx;
			color: #666;
			line-height: 1.8;
			margin-bottom: 10rpx;
		}
	}
}
</style>