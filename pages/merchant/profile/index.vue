<template>
	<view class="profile-container">
		<!-- 店铺信息 -->
		<view class="store-info">
			
			<view class="merchant-info">
				<view class="avatar-box">
					<image class="avatar" :src="storeInfo.mer_avatar || '/static/images/store-default.png'"></image>
				</view>
				<view class="info">
					<view class="name">{{ storeInfo.mer_name || '我的店铺' }} 
						<text v-if="storeInfo.mer_state ==1" class="status">营业中</text>
						<text v-else class="status1">休息中</text>
					</view>
					<!-- <view class="phone">{{ storeInfo.phone || '暂无联系方式' }}</view> -->
				</view>
			</view>
		</view>

		<!-- 账户总览 -->
		<view class="account-overview">
			<view class="overview-header">
				<text>账户总览</text>
				<text class="more-link">></text>
			</view>
			
			<view class="overview-data">
				<view class="data-item">
					<view class="data-label">总资产</view>
					<view class="data-num">¥ {{ storeInfo.totalAsset || '0.00' }}</view>
				</view>
				<view class="data-item">
					<view class="data-label">昨日收入</view>
					<view class="data-num">¥ {{ storeInfo.yesterdayIncome || '0.00' }}</view>
				</view>
			</view>
		</view>
		
		
		<!-- 等级中心 -->
		<view class="level-center">
			<view class="level-title">等级中心</view>
			<view class="level-more">查看等级 ></view>
		</view>

		<!-- 功能服务 -->
		<view class="function-services">
			<view class="service-title">功能服务</view>
			
			<view class="service-grid">
				<view class="service-item" v-for="(item, index) in serviceList" :key="index" @click="goPage(item.url)">
					<view class="service-icon" :style="{ color: item.color }">
						<text class="iconfont" :class="item.icon"></text>
					</view>
					<view class="service-name">{{ item.name }}</view>
				</view>
			</view>
		</view>

		<!-- 底部导航栏 -->
		<view class="merchant-footer">
			<u-tabbar :value="activeTab" @change="changeTab" :fixed="true" :placeholder="true"
				:safeAreaInsetBottom="true" activeColor="#FFD700">
				<u-tabbar-item text="首页" icon="home"></u-tabbar-item>
				<u-tabbar-item text="订单" icon="file-text"></u-tabbar-item>
			
				<u-tabbar-item text="我的店铺" icon="account"></u-tabbar-item>
			</u-tabbar>
		</view>
	</view>
</template>

<script>
import { HTTP_REQUEST_URL } from '@/config/app';
import { getStoreDetail } from '@/api/store';

export default {
	data() {
		return {
			domain: HTTP_REQUEST_URL,
			storeInfo: {
				name: '重庆友伴同行网络科技',
				avatar: '/static/images/store-avatar.png',
				phone: '13051579900',
				totalAsset: '0.00',
				yesterdayIncome: '0.00'
			},
			serviceList: [
				{ name: '财务数据', icon: 'icon-finance', color: '#FFD700', url: '/pages/merchant/finance/index' },
				{ name: '大额收款', icon: 'icon-payment', color: '#FFD700', url: '/pages/merchant/payment/index' },
				{ name: '门店设置', icon: 'icon-store', color: '#FFD700', url: '/pages/merchant/setting/store' },
				{ name: '当前账号', icon: 'icon-account', color: '#FFD700', url: '/pages/merchant/account/index' },
				{ name: '分享惠客', icon: 'icon-share', color: '#FFD700', url: '/pages/merchant/share/index' },
				{ name: '预订', icon: 'icon-booking', color: '#FFD700', url: '/pages/merchant/booking/index' },
				{ name: '收款码管理', icon: 'icon-qrcode', color: '#FFD700', url: '/pages/merchant/qrcode/index' },
				{ name: '我的设备', icon: 'icon-device', color: '#FFD700', url: '/pages/merchant/device/index' },
				{ name: '交接班', icon: 'icon-shift', color: '#FFD700', url: '/pages/merchant/shift/index' },
				{ name: '自助收银', icon: 'icon-selfservice', color: '#FFD700', url: '/pages/merchant/selfservice/index' },
				{ name: '我的会员', icon: 'icon-member', color: '#FFD700', url: '/pages/merchant/member/index' },
				{ name: '店铺信息管理', icon: 'icon-storeinfo', color: '#FFD700', url: '/pages/merchant/storeinfo/index' }
			],
			activeTab: 2,
		}
	},
	onLoad(options) {
		if (options.mer_id) {
			this.mer_id = options.mer_id;
			this.getStoreInfo();
		}

		uni.setNavigationBarTitle({
			title: '店铺中心'
		});
	},
	methods: {
		// 获取店铺信息
		getStoreInfo() {
			// 实际项目中应该调用接口获取店铺数据
			console.log('获取店铺信息，商户ID:', this.mer_id);
			getStoreDetail(this.mer_id).then(res => {
				this.storeInfo = res.data;
			});
			
		},

		// 页面跳转
		goPage(url) {
			if (!this.mer_id) {
				return this.$util.Tips({
					title: '请先选择店铺'
				});
			}

			let fullUrl = url;
			if (url.indexOf('?') > -1) {
				fullUrl += '&mer_id=' + this.mer_id;
			} else {
				fullUrl += '?mer_id=' + this.mer_id;
			}

			uni.navigateTo({
				url: fullUrl
			});
		},
			// 切换底部导航
			changeTab(index) {
			this.activeTab = index;
			// 获取当前商户ID
			const mer_id = this.mer_id
			// 根据索引切换不同页面
			switch (index) {
				case 0: // 首页
				uni.redirectTo({
						url: `/pages/merchant/index?mer_id=${this.mer_id}`
					});
					break;
				case 1: // 订单
					uni.redirectTo({
						url: `/pages/merchant/order/index?mer_id=${mer_id}`
					});
					break;
				// case 2: // 商品
				// 	uni.redirectTo({
				// 		url: `/pages/merchant/goods/index?mer_id=${mer_id}`
				// 	});
				// 	break;
				case 2: // 我的店铺
					
					break;
			}
		}
	}
}
</script>

<style lang="scss" scoped>
.profile-container {
	min-height: 100vh;
	background-color: #f5f5f5;
	padding-bottom: 120rpx;
}

.store-info {
	background-color: #FFD700;
	padding: 30rpx 30rpx 40rpx;
	color: #333;
	
	.store-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 30rpx;
		
		.header-title {
			font-size: 36rpx;
			font-weight: bold;
		}
		
		.header-icons {
			display: flex;
			
			.icon-item {
				margin-left: 20rpx;
				font-size: 32rpx;
			}
		}
	}
	
	.merchant-info {
		display: flex;
		align-items: center;
		
		.avatar-box {
			width: 100rpx;
			height: 100rpx;
			border-radius: 50%;
			overflow: hidden;
			border: 2rpx solid #fff;
			
			.avatar {
				width: 100%;
				height: 100%;
			}
		}
		
		.info {
			margin-left: 20rpx;
			
			.name {
				font-size: 32rpx;
				font-weight: bold;
				margin-bottom: 10rpx;
				
				.status {
					font-size: 24rpx;
					background-color: #4CAF50;
					color: #fff;
					padding: 4rpx 12rpx;
					border-radius: 20rpx;
					margin-left: 10rpx;
					font-weight: normal;
				}
				.status1 {
					font-size: 24rpx;
					background-color: #999;
					color: #fff;
					padding: 4rpx 12rpx;
					border-radius: 20rpx;
					margin-left: 10rpx;
					font-weight: normal;
				}
			}
			
			.phone {
				font-size: 28rpx;
				color: #333;
			}
		}
	}
}

.account-overview {
	margin: 20rpx;
	background-color: #fff;
	border-radius: 12rpx;
	padding: 30rpx;
	
	.overview-header {
		display: flex;
		justify-content: space-between;
		margin-bottom: 30rpx;
		font-size: 30rpx;
		
		.more-link {
			color: #999;
		}
	}
	
	.overview-data {
		display: flex;
		
		.data-item {
			flex: 1;
			
			.data-label {
				font-size: 28rpx;
				color: #666;
				margin-bottom: 10rpx;
			}
			
			.data-num {
				font-size: 36rpx;
				font-weight: bold;
			}
		}
	}
}

.smart-banner {
	margin: 20rpx;
	border-radius: 12rpx;
	overflow: hidden;
	
	image {
		width: 100%;
	}
}

.level-center {
	margin: 20rpx;
	background-color: #fff;
	border-radius: 12rpx;
	padding: 30rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
	
	.level-title {
		font-size: 30rpx;
		font-weight: bold;
	}
	
	.level-more {
		font-size: 28rpx;
		color: #999;
	}
}

.function-services {
	margin: 20rpx;
	background-color: #fff;
	border-radius: 12rpx;
	padding: 30rpx;
	
	.service-title {
		font-size: 30rpx;
		font-weight: bold;
		margin-bottom: 30rpx;
	}
	
	.service-grid {
		display: flex;
		flex-wrap: wrap;
		
		.service-item {
			width: 25%;
			text-align: center;
			margin-bottom: 40rpx;
			
			.service-icon {
				width: 80rpx;
				height: 80rpx;
				line-height: 80rpx;
				margin: 0 auto;
				
				.iconfont {
					font-size: 50rpx;
				}
			}
			
			.service-name {
				font-size: 24rpx;
				margin-top: 10rpx;
				color: #333;
			}
		}
	}
}

.merchant-footer {
	position: fixed;
	bottom: 0;
	left: 0;
	width: 100%;
	height: 100rpx;
	background-color: #fff;
	display: flex;
	border-top: 1rpx solid #eee;
	z-index: 99;
	
	.footer-item {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		
		.iconfont {
			font-size: 40rpx;
			margin-bottom: 6rpx;
		}
		
		.footer-text {
			font-size: 24rpx;
		}
		
		&.active {
			color: #FFD700;
		}
	}
}
</style>