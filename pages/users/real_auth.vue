<template>
	<view :style="viewColor">
		<form report-submit='true'>
			<h2>实名认证</h2>
			<view class="ChangePassword">
				<view class="list">
					<view class="item">
						<input type='text' name='real_name' placeholder='请输入真实姓名' placeholder-class='placeholder' class="codeIput"
							v-model="formData.real_name" :disabled="userInfo.status == 1"></input>
					</view>
					<view class="item acea-row row-between-wrapper">
						<input type='text' placeholder='请输入身份证号码' placeholder-class='placeholder' class="codeIput"
							v-model="formData.id_card" :disabled="userInfo.status == 1"></input>
					</view>
				</view>
				<view class="status-info" v-if="userInfo.status !== 0">
					<view class="status-text" :class="{'success': userInfo.status == 1, 'fail': userInfo.status == -1}">
						{{ userInfo.status == 1 ? '认证成功' : userInfo.status == -1 ? '认证失败：' + userInfo.msg : '' }}
					</view>
				</view>
				<button form-type="submit" @click="submitAuth" class="confirmBnt" v-if="userInfo.status !== 1">{{ userInfo.status == -1 ? '重新认证' : '提交认证' }}</button>
			</view>
		</form>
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
			
			// 提交认证
			realAuthSubmit(that.formData).then(res => {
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
				uni.showToast({
					title: err,
					icon: 'none',
					duration: 2000
				});
			});
		}
	}
}
</script>

<style scoped lang="scss">
h2 {
	font-size: 32rpx;
	font-weight: bold;
	padding: 30rpx;
}
.ChangePassword {
	background-color: #fff;
	padding: 30rpx;
	
	.list {
		.item {
			border-bottom: 1px solid #eee;
			margin-bottom: 30rpx;
			padding-bottom: 20rpx;
			
			input {
				font-size: 28rpx;
				height: 80rpx;
				width: 100%;
			}
		}
	}
	
	.status-info {
		margin: 30rpx 0;
		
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
	
	.confirmBnt {
		font-size: 32rpx;
		height: 90rpx;
		line-height: 90rpx;
		color: #fff;
		border-radius: 45rpx;
		margin-top: 60rpx;
		background-color: var(--view-theme);
	}
}
</style>