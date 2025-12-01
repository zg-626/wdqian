<template>
	<view class="merchant-container" :style="viewColor">
		<!-- 顶部店铺信息 -->
		<view class="merchant-header" v-if="store">
			<image :src="store.mer_avatar" mode="aspectFill"></image>
			<span class='font line1'>{{ store.mer_name || '暂无店铺' }}</span>
		</view>

		<!-- 收款码按钮 -->
		<!-- <view class="erweima" @click="goToPaymentCode">
			<text class="iconfont icon-erweima businessIcon"></text>
			<view>收款码</view>
		</view> -->
		<view class="payment-code-button" @click="goToPaymentCode">
			<view class="payment-code-icon">
				<text class="iconfont icon-erweima"></text>
			</view>
			<view class="payment-code-text">收款码</view>
		</view>
		<!-- 数据统计卡片 - 点击切换展示 -->
		<view class="data-card">
			<view class="card-header">
				<view class="card-title">
					<text>经营数据</text>
					<text class="date-info">截止到{{ currentDate }}</text>
				</view>
				<!-- <view class="more-link" @click="goToStatistics">
					更多<text class="iconfont icon-xiangyou"></text>
				</view> -->
			</view>

			<!-- 今日店铺积分 -->
			<view class="today-points">
				<view class="points-title">今日店铺积分</view>
				<view class="points-display">
					<view class="points-row">
						<view v-for="(digit, index) in displayPoints" :key="index" class="point-digit">{{ digit }}
						</view>
						<view class="point-dot">.</view>
						<view v-for="(digit, index) in displayPointsDecimal" :key="'d' + index" class="point-digit">
							{{ digit }}</view>
					</view>
				</view>
			</view>

			<!-- 今日等级奖励积分 -->
			<!-- <view class="reward-points">
				<view class="reward-text">今日等级奖励积分: {{ todayData.rewardPoints }}</view>
				<view class="statistics-range">
					<text class="range-icon iconfont icon-tishi"></text>
					<text class="range-text">统计范围</text>
				</view>
			</view> -->

			<!-- 数据指标切换按钮 -->
			<view class="data-tabs">
				<view class="tab-item" :class="{ active: activeDataTab === 'sales' }" @click="switchDataTab('sales')">
					<view class="tab-title">今日营业额(元)</view>
					<view class="tab-value">{{ todayData.payPrice }}</view>
					<view class="tab-indicator" v-if="activeDataTab === 'sales'"></view>
				</view>
				<view class="tab-item" :class="{ active: activeDataTab === 'orders' }" @click="switchDataTab('orders')">
					<view class="tab-title">今日订单数(单)</view>
					<view class="tab-value">{{ todayData.orderNum }}</view>
					<view class="tab-indicator" v-if="activeDataTab === 'orders'"></view>
				</view>
				<view class="tab-item" :class="{ active: activeDataTab === 'receivable' }"
					@click="switchDataTab('receivable')">
					<view class="tab-title">今日应收(元)</view>
					<view class="tab-value">{{ todayData.actualPrice }}</view>
					<view class="tab-indicator" v-if="activeDataTab === 'receivable'"></view>
				</view>
			</view>

			<!-- 统计详情 - 根据选中的标签显示不同内容 -->
			<view class="statistics-details" v-if="activeDataTab === 'sales'">
				<view class="stat-item">
					<view class="stat-label">店铺收款营业额</view>
					<view class="stat-value">{{ todayData.payPrice }}</view>
				</view>
				<view class="stat-item">
					<view class="stat-label">收取费用</view>
					<view class="stat-value">{{ todayData.payFee }}</view>
				</view>
				<view class="stat-item">
					<view class="stat-label">已结算金额</view>
					<view class="stat-value">{{ todayData.settlementPrice }}</view>
				</view>
				<view class="stat-item">
					<view class="stat-label">未结算金额</view>
					<view class="stat-value">{{ todayData.unSettlementPrice }}</view>
				</view>
				<view class="stat-item">
					<view class="stat-label">实际结算金额</view>
					<view class="stat-value">{{ todayData.actualSettlementPrice }}</view>
				</view>
			</view>

			<view class="statistics-details" v-if="activeDataTab === 'orders'">
				<view class="stat-item">
					<view class="stat-label">收款订单数</view>
					<view class="stat-value">{{ todayData.orderNum }}</view>
				</view>
				<!-- <view class="stat-item">
					<view class="stat-label">退款订单数</view>
					<view class="stat-value">{{ orderStats.refundOrders }}</view>
				</view> -->
			</view>

			<view class="statistics-details" v-if="activeDataTab === 'receivable'">
				<view class="stat-item">
					<view class="stat-label">店铺收款应收</view>
					<view class="stat-value">{{ todayData.actualPrice }}</view>
				</view>
				<!-- <view class="stat-item">
					<view class="stat-label">店铺收款退款</view>
					<view class="stat-value">{{ receivableStats.storeRefund }}</view>
				</view>
				<view class="stat-item">
					<view class="stat-label">汇款订单应收</view>
					<view class="stat-value">{{ receivableStats.remittanceReceivable }}</view>
				</view>
				<view class="stat-item">
					<view class="stat-label">汇款订单退款</view>
					<view class="stat-value">{{ receivableStats.remittanceRefund }}</view>
				</view> -->
			</view>

			<!-- 统计时间说明 -->
			<view class="statistics-time">
				* 统计数据时间: 今日0:00~当前
			</view>

			<!-- 展开昨日数据按钮 -->
			<view class="expand-button" @click="toggleYesterdayData">
				<text>展开昨日数据</text>
				<text class="iconfont" :class="showYesterdayData ? 'icon-xiangshang' : 'icon-xiangxia'"></text>
			</view>

			<!-- 昨日数据区域 -->
			<!-- 昨日数据区域 -->
			<view class="yesterday-data" v-if="showYesterdayData">
				<view class="data-tabs">
					<view class="tab-item" :class="{ active: activeYesterdayTab === 'sales' }"
						@click="switchYesterdayTab('sales')">
						<view class="tab-title">营业额(元)</view>
						<view class="tab-value">{{ yesterdayData.payPrice }}</view>
						<view class="tab-indicator" v-if="activeYesterdayTab === 'sales'"></view>
					</view>
					<view class="tab-item" :class="{ active: activeYesterdayTab === 'orders' }"
						@click="switchYesterdayTab('orders')">
						<view class="tab-title">订单数(单)</view>
						<view class="tab-value">{{ yesterdayData.orderNum }}</view>
						<view class="tab-indicator" v-if="activeYesterdayTab === 'orders'"></view>
					</view>
					<view class="tab-item" :class="{ active: activeYesterdayTab === 'receivable' }"
						@click="switchYesterdayTab('receivable')">
						<view class="tab-title">应收(元)</view>
						<view class="tab-value">{{ yesterdayData.actualPrice }}</view>
						<view class="tab-indicator" v-if="activeYesterdayTab === 'receivable'"></view>
					</view>
				</view>

				<!-- 统计详情 - 根据选中的标签显示不同内容 -->
				<view class="statistics-details" v-if="activeYesterdayTab === 'sales'">
					<view class="stat-item">
						<view class="stat-label">店铺收款营业额</view>
						<view class="stat-value">{{ yesterdayData.payPrice }}</view>
					</view>
					<view class="stat-item">
						<view class="stat-label">收取费用</view>
						<view class="stat-value">{{ yesterdayData.payFee || 0.00 }}</view>
					</view>
					<view class="stat-item">
					<view class="stat-label">已结算金额</view>
					<view class="stat-value">{{ yesterdayData.settlementPrice }}</view>
				</view>
				<view class="stat-item">
					<view class="stat-label">未结算金额</view>
					<view class="stat-value">{{ yesterdayData.unSettlementPrice }}</view>
				</view>
				<view class="stat-item">
					<view class="stat-label">实际结算金额</view>
					<view class="stat-value">{{ yesterdayData.actualSettlementPrice }}</view>
				</view>
				</view>

				<view class="statistics-details" v-if="activeYesterdayTab === 'orders'">
					<view class="stat-item">
						<view class="stat-label">收款订单数</view>
						<view class="stat-value">{{ yesterdayData.orderNum }}</view>
					</view>
					
				</view>

				<view class="statistics-details" v-if="activeYesterdayTab === 'receivable'">
					<view class="stat-item">
						<view class="stat-label">店铺收款应收</view>
						<view class="stat-value">{{ yesterdayData.actualPrice }}</view>
					</view>
				</view>
			</view>

			<!-- 抵用券和积分信息 -->
			<view class="card-foot">
				<!-- 美化后的数据卡片 -->
				<view class="data-cards-container">
					<!-- 抵用券卡片 -->
					<view class="data-card-item" @click="goToDataDetail('deduction')">
						<view class="card-item-title">累计抵用券</view>
						<view class="card-item-value">{{ pointsData.deduction || 0 }}</view>
						<view class="card-item-icon">
							<text class="iconfont icon-xiangyou"></text>
						</view>
					</view>
					
					<!-- 添加抵用券转移按钮 - 移到数据卡片底部 -->
					<view v-if="pointsData.deduction > 0" class="action-button deduction-exchange-btn" @click.stop="exchangeCoupon">
						<view class="action-button-content">
							<text class="iconfont icon-zhuanru"></text>
							<text>将抵用券转入我的账户</text>
						</view>
					</view>
					
					<!-- 积分卡片 -->
					<view class="data-card-item" @click="goToDataDetail('integral')">
						<view class="card-item-title">积分</view>
						<view class="card-item-value">{{ pointsData.integral }}</view>
						<view class="card-item-icon">
							<text class="iconfont icon-xiangyou"></text>
						</view>
					</view>
					
					<!-- 余额卡片 -->
					<view class="data-card-item" @click="goToDataDetail('balance')">
						<view class="card-item-title">余额(抵用券支付)</view>
						<view class="card-item-value">{{ pointsData.mer_money }}</view>
						<view class="card-item-icon">
							<text class="iconfont icon-xiangyou"></text>
						</view>
					</view>
				</view>

				<!-- 新增：余额提现按钮 -->
				<view class="action-button withdraw-btn" @click="goToMerchantWithdrawal">
					<view class="action-button-content">
						<text class="iconfont icon-jinbi"></text>
						<text>余额提现</text>
					</view>
					<text class="iconfont icon-xiangyou"></text>
				</view>

				<!-- 新增：提现记录入口 -->
				<view class="action-button history-btn" @click="goToWithdrawalHistory">
					<view class="action-button-content">
						<text class="iconfont icon-zhangdan"></text>
						<text>提现记录</text>
					</view>
					<text class="iconfont icon-xiangyou"></text>
				</view>

				<!-- 参与活动按钮 -->
				<!-- <view class="activity-button" @click="goToActivity">
					<view>
						<text class="activity-icon">⭐</text>
						<text>参与活动</text>
					</view>
					<text class="iconfont icon-xiangyou"></text>
				</view> -->
			</view>
		</view>




		<!-- 底部导航栏 -->
		<view class="merchant-footer">
			<u-tabbar :value="activeTab" @change="changeTab" :fixed="true" :placeholder="true"
				:safeAreaInsetBottom="true" activeColor="#FFD700">
				<u-tabbar-item text="首页" icon="home"></u-tabbar-item>
				<u-tabbar-item text="订单" icon="file-text"></u-tabbar-item>

				<!--  <u-tabbar-item text="我的店铺" icon="account"></u-tabbar-item> -->
			</u-tabbar>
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
import { mapGetters } from "vuex";
import { HTTP_REQUEST_URL } from '@/config/app';
import { getStoreDetail } from '@/api/store';
import { getStatistics, couponExchange } from '@/api/merchant';
export default {
	data() {
		return {
			domain: HTTP_REQUEST_URL,
			downStatus: false,
			storeInfo: null,
			activeTab: 0,
			activeDataTab: 'sales', // 当前激活的数据标签
			activeYesterdayTab: 'sales', // 昨日数据当前激活的标签
			currentDate: '2025年04月09日',
			currentSwiperIndex: 0,
			showYesterdayData: false,
			displayPoints: [0, 0, 0, 0, 0, 0, 0, 0],
			displayPointsDecimal: [0, 0],
			integralValue: 0, // 存储积分值
			todayData: {
				orderNum: 0,
				actualPrice: 0.00,
				likeStore: 0,
				payPrice: 0.00,
				payUser: 0.00,
				integral: 0.00,
				payFee: 0.00,
				settlementPrice:0.00,
				unSettlementPrice:0.00,
				actualSettlementPrice:0.00,

			},
			storeStats: {
				totalSales: 0.00,
				totalRefunds: 0.00,
				remittanceSales: 0.00,
				remittanceRefunds: 0.00
			},
			// 新增订单统计数据
			orderStats: {
				paymentOrders: 0,
				refundOrders: 0
			},
			// 新增应收统计数据
			// receivableStats: {
			// 	storeReceivable: 0.00,
			// 	storeRefund: 0.00,
			// 	remittanceReceivable: 0.00,
			// 	remittanceRefund: 0.00
			// },
			yesterdayData: {
				orderNum: 0,
				actualPrice: 0.00,
				likeStore: 0,
				payPrice: 0.00,
				payUser: 0.00,
				integral: 0.00,
				settlementPrice:0.00,
				unSettlementPrice:0.00,
				actualSettlementPrice:0.00,
			},
			pointsData: {
				deduction: 0,
				integral: 0,
				mer_money: 0,
			},
			store: {},
			mer_id: '',

		}
	},
	computed: {
		...mapGetters(['viewColor', 'keyColor'])
	},
	onLoad(options) {
		console.log(options.mer_id);
		this.mer_id = options.mer_id;
		let mer_id = options.mer_id;
		this.getMerchant(mer_id);
		this.getStoreList();
		this.formatCurrentDate();
		uni.setNavigationBarTitle({
			title: '商户管理'
		});
	},
	methods: {
		// 格式化当前日期
		formatCurrentDate() {
			const date = new Date();
			const year = date.getFullYear();
			const month = date.getMonth() + 1;
			const day = date.getDate();
			this.currentDate = `${year}年${month < 10 ? '0' + month : month}月${day < 10 ? '0' + day : day}日`;
		},
		// 切换昨日数据标签
		switchYesterdayTab(tab) {
			this.activeYesterdayTab = tab;
		},
		// 轮播切换事件
		onSwiperChange(e) {
			this.currentSwiperIndex = e.detail.current;
		},

		// 切换昨日数据显示
		toggleYesterdayData() {
			this.showYesterdayData = !this.showYesterdayData;
		},

		// 跳转到收款码页面
		goToPaymentCode() {
			uni.navigateTo({
				url: `/pages/payment/index?mer_id=${this.mer_id}`
			});
		},

		// 新增：跳转到数据统计页面
		goToStatistics() {
			uni.navigateTo({
				url: '/pages/merchant/statistics/index'
			});
		},

		// 跳转到数据详情页面
		goToDataDetail(type) {
			uni.navigateTo({
				url: `/pages/merchant/merchantData/index?mer_id=${this.mer_id}&type=${type}`
			});
		},

		// 抵用券转入我的账户
		exchangeCoupon(e) {
			e && e.stopPropagation(); // 阻止事件冒泡
			uni.showModal({
				title: '抵用券转移',
				content: `确定将${this.pointsData.deduction}抵用券转入您的个人账户吗？`,
				success: (res) => {
					if (res.confirm) {
						uni.showLoading({
							title: '转移中...'
						});
						
						couponExchange({
							mer_id: this.mer_id
						}).then(res => {
							uni.hideLoading();
							if (res.status === 200) {
								uni.showToast({
									title: '转移成功',
									icon: 'success'
								});
								// 刷新数据
								this.getStoreList();
							} else {
								uni.showToast({
									title: res.msg || '转移失败',
									icon: 'none'
								});
							}
						}).catch(err => {
							uni.hideLoading();
							uni.showToast({
								title: '转移失败，请稍后重试',
								icon: 'none'
							});
							console.error('抵用券转移失败:', err);
						});
					}
				}
			});
		},

		// 跳转到活动页面
		goToActivity() {
			uni.navigateTo({
				url: '/pages/merchant/activity/index'
			});
		},

		// 获取商户信息
		getMerchant(id) {
			getStoreDetail(id).then(res => {
				this.store = res.data;
				// 保存到 Vuex
				// this.$store.dispatch('setCurrentMerchant', res.data);
			})
		},

		// 新增：跳转到商户提现页面
		goToMerchantWithdrawal() {
			uni.navigateTo({
				
				url: `/pages/merchant/withdraw/index?mer_id=${this.mer_id}`
			});
		},

		// 新增：跳转到提现记录页面
		goToWithdrawalHistory() {
			uni.navigateTo({
				url: `/pages/merchant/withdraw/history?mer_id=${this.mer_id}`
			});
		},

		// 切换数据标签
		switchDataTab(tab) {
			this.activeDataTab = tab;
			// 不再在这里更新积分显示
		},

		// 更新积分显示的专用方法
		updateIntegralDisplay() {
			if (this.todayData && this.todayData.integral) {
				this.integralValue = this.todayData.integral;
				// 将积分值转换为显示格式
				const valueStr = this.integralValue.toFixed(2);
				const parts = valueStr.split('.');
				const intPart = parts[0].padStart(8, '0');
				const decimalPart = parts[1] || '00';

				// 更新整数部分和小数部分
				this.displayPoints = intPart.split('').map(Number);
				this.displayPointsDecimal = decimalPart.split('').map(Number);
			} else {
				this.integralValue = 0;
				this.displayPoints = [0, 0, 0, 0, 0, 0, 0, 0];
				this.displayPointsDecimal = [0, 0];
			}
		},

		// 更新显示的数字（保留兼容性）
		updateDisplayPoints(value) {
			// 将数字转为字符串并填充到指定长度
			console.log('今日积分',value);
			const valueStr = value.toFixed(2);
			const parts = valueStr.split('.');
			const intPart = parts[0].padStart(8, '0');
			const decimalPart = parts[1] || '00';

			// 更新整数部分和小数部分
			this.displayPoints = intPart.split('').map(Number);
			this.displayPointsDecimal = decimalPart.split('').map(Number);
		},

		// 获取店铺列表
		getStoreList() {
			getStatistics(this.mer_id).then(res => {
				console.log('获取统计数据成功:', res);

				if (res.data) {
					this.storeInfo = res.data.data;
					this.pointsData ={
						integral: res.data.integral,
						deduction: res.data.deduction,
						mer_money: res.data.mer_money
					}
					console.log(this.pointsData.integral);
					
					// 处理今日数据
					if (this.storeInfo.today) {
						this.todayData = this.storeInfo.today



						// 更新订单统计数据
						this.orderStats = {
							paymentOrders: this.storeInfo.today.orderNum || 0,
							refundOrders: 0
						};


					}

					// 处理昨日数据
					// 处理昨日数据
					if (this.storeInfo.yesterday) {
						this.yesterdayData = this.storeInfo.yesterday
					} else {
						// 如果没有昨日数据，初始化默认值
						// this.yesterdayData = {
						// 	orderNum: 0,
						// 	actualPrice: 0.00,
						// 	likeStore: 0,
						// 	payPrice: 0.00,
						// 	payUser: 0.00,
						// 	integral: 0.00,
						// 	deduction: 0.00,
						// 	payFee: 0.00,
						// 	availableVouchers: 0.00,
						// 	frozenVouchers: 0.00,
						// 	pendingVouchers: 0.00,
						// 	activatableVouchers: 0.00
						// };
					}

	

					// 更新积分显示（使用专用方法）
					this.updateIntegralDisplay();
					
					// 初始化标签为销售额（不会影响积分显示）
					this.activeDataTab = 'sales';
				}
			}).catch(err => {
				console.error('获取统计数据失败:', err);
				// 发生错误时初始化默认数据
				this.initDefaultData();
			});
		},

		// 关闭店铺列表
		changeClose() {
			this.downStatus = false;
		},

		// 获取店铺信息
		getStoreInfo(data) {
			if (!data) return;
			this.storeInfo = data;
			if (data && data.merchant && data.merchant.mer_name) {
				uni.setNavigationBarTitle({
					title: data.merchant.mer_name
				});
			} else {
				uni.setNavigationBarTitle({
					title: '商户管理'
				});
			}
		},

		// 功能模块跳转
		goNext(item) {
			uni.navigateTo({
				url: item.url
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
					// 当前页面，不跳转
					break;
				case 1: // 订单
					uni.redirectTo({
						url: `/pages/merchant/order/index?mer_id=${mer_id}`
					});
					break;
				case 2: // 我的店铺
					uni.redirectTo({
						url: `/pages/merchant/profile/index?mer_id=${mer_id}`
					});
					break;
			}
		}
	}
}
</script>

<style lang="scss" scoped>
.merchant-container {
	min-height: 100vh;
	background-color: #f5f5f5;
}

.merchant-header {
	height: 100rpx;
	position: relative;
	width: 100%;
	padding: 20rpx 30rpx;
	display: flex;
	justify-content: flex-start;
	align-items: center;
	background-color: #fff;
	border-bottom: 1px solid #eee;

	.font {
		max-width: 260rpx;
		display: inline-block;
		margin-left: 20rpx;
		line-height: 40rpx;
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
	}

	image {
		width: 80rpx;
		height: 80rpx;
		border-radius: 50%;
	}
}

.erweima {
	// position: absolute;
	// top: 20rpx;
	// right: 30rpx;
	display: flex;
	// flex-direction: column;
	align-items: center;
	justify-content: center;
	z-index: 10;
	background-color:#ffbc00;	
	color:#FFFFFF;

	.businessIcon {
		font-size: 50rpx;
		color: #2291F8;
		margin-bottom: 5rpx;
	}

	view {
		font-size: 24rpx;
		color: #666;
	}
}

.data-card {
	margin: 20rpx;
	background-color: #FFFFFF;
	border-radius: 16rpx;
	padding: 30rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);

	.card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;

		.card-title {
			font-size: 30rpx;
			font-weight: bold;
			color: #333;
			display: flex;
			align-items: center;

			.date-info {
				font-size: 24rpx;
				color: #999;
				font-weight: normal;
				margin-left: 10rpx;
			}
		}

		.more-link {
			font-size: 24rpx;
			color: #999;

			.iconfont {
				font-size: 24rpx;
				margin-left: 4rpx;
			}
		}
	}

	.today-points {
		margin-top: 20rpx;

		.points-title {
			font-size: 28rpx;
			color: #666;
			margin-bottom: 10rpx;
		}
	}

	.points-display {
		margin: 20rpx 0;

		.points-row {
			display: flex;
			justify-content: center;
			align-items: center;
		}

		.point-digit {
			width: 60rpx;
			height: 80rpx;
			background-color: #f8f8f8;
			border: 1px solid #ddd;
			border-radius: 8rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			font-size: 42rpx;
			font-weight: bold;
			color: #333;
			margin: 0 4rpx;
		}

		.point-dot {
			font-size: 42rpx;
			font-weight: bold;
			margin: 0 4rpx;
		}
	}

	.reward-points {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 30rpx;

		.reward-text {
			font-size: 26rpx;
			color: #666;
		}

		.statistics-range {
			display: flex;
			align-items: center;
			font-size: 24rpx;
			color: #999;

			.range-icon {
				margin-right: 4rpx;
				font-size: 24rpx;
			}
		}
	}

	.data-tabs {
		display: flex;
		justify-content: space-between;
		background-color: #FFF9E6;
		border-radius: 8rpx;
		padding: 20rpx 0;
		margin-bottom: 30rpx;

		.tab-item {
			flex: 1;
			text-align: center;
			position: relative;
			padding: 10rpx 0;

			.tab-title {
				font-size: 24rpx;
				color: #666;
				margin-bottom: 10rpx;
			}

			.tab-value {
				font-size: 32rpx;
				font-weight: bold;
				color: #333;
			}

			.tab-indicator {
				position: absolute;
				bottom: -10rpx;
				left: 50%;
				transform: translateX(-50%);
				width: 40rpx;
				height: 6rpx;
				background-color: #ffd700; // 使用主题色
				border-radius: 3rpx;
			}

			&.active {
				.tab-title {
					color: #ffd700; // 使用主题色
				}

				.tab-value {
					color: #ffd700; // 使用主题色
				}
			}
		}
	}

	.statistics-details {
		margin-top: 20rpx;
		background-color: #f8f8f8;
		border-radius: 8rpx;
		padding: 20rpx;

		.stat-item {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 15rpx 0;
			border-bottom: 1px solid #eee;

			&:last-child {
				border-bottom: none;
			}

			.stat-label {
				font-size: 26rpx;
				color: #666;
			}

			.stat-value {
				font-size: 28rpx;
				color: #333;
				font-weight: bold;
			}
		}
	}

	.statistics-time {
		margin-top: 15rpx;
		font-size: 24rpx;
		color: #999;
	}

	.expand-button {
		margin-top: 20rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 26rpx;
		color: #666;

		.iconfont {
			margin-left: 10rpx;
			font-size: 24rpx;
		}
	}

	.yesterday-data {
		margin-top: 20rpx;
		padding-top: 20rpx;
		border-top: 1px solid #eee;

		.yesterday-section {
			margin-bottom: 30rpx;
		}

		.yesterday-header {
			margin-bottom: 20rpx;

			.yesterday-title {
				font-size: 28rpx;
				font-weight: bold;
				color: #333;
				margin-bottom: 10rpx;
				display: block;
			}

			.yesterday-date {
				font-size: 24rpx;
				color: #999;
				display: block;
			}
		}

		.yesterday-tabs,
		.night-tabs {
			margin-top: 15rpx;
		}

		.night-section {
			margin-top: 30rpx;

			.night-date {
				font-size: 24rpx;
				color: #999;
				margin-bottom: 15rpx;
			}
		}

		.voucher-points-section {
			margin-top: 30rpx;
			padding-top: 20rpx;
			border-top: 1px solid #eee;
		}

		.section-title {
			font-size: 28rpx;
			font-weight: bold;
			color: #333;
			margin-bottom: 20rpx;
		}

		.voucher-grid {
			display: grid;
			grid-template-columns: 1fr 1fr;
			grid-gap: 20rpx;
			margin-bottom: 30rpx;

			.voucher-item {
				.voucher-label {
					font-size: 26rpx;
					color: #666;
					margin-bottom: 10rpx;
				}

				.voucher-value {
					font-size: 30rpx;
					color: #333;
					font-weight: bold;
				}
			}
		}

		.points-section {
			margin-top: 30rpx;
		}

		.points-grid {
			display: grid;
			grid-template-columns: 1fr 1fr 1fr;
			grid-gap: 20rpx;
			margin-bottom: 30rpx;

			.points-item {
				.points-label {
					font-size: 26rpx;
					color: #666;
					margin-bottom: 10rpx;
				}

				.points-value {
					font-size: 30rpx;
					color: #333;
					font-weight: bold;
				}
			}
		}

		.activity-button {
			margin-top: 20rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 20rpx;
			background-color: #f8f8f8;
			border-radius: 10rpx;

			.activity-left {
				display: flex;
				align-items: center;

				.activity-icon {
					color: #FFD700;
					margin-right: 10rpx;
				}
			}
		}
	}

	.card-foot {
		margin-top: 30rpx;
		padding-top: 30rpx;
		border-top: 1px solid #eee;

		.data-cards-container {
			display: flex;
			flex-direction: column;
			gap: 20rpx;
			margin-bottom: 30rpx;
		}

		.data-card-item {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 20rpx;
			background-color: #f8f8f8;
			border-radius: 12rpx;
			box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
			transition: all 0.3s;
			position: relative; // 确保相对定位，以便放置转移按钮

			&:active {
				transform: scale(0.98);
				background-color: #f0f0f0;
			}

			.card-item-title {
				font-size: 28rpx;
				color: #666;
				flex: 1;
			}

			.card-item-value {
				font-size: 32rpx;
				font-weight: bold;
				color: #333;
				margin: 0 20rpx;
			}

			.card-item-icon {
				.iconfont {
					font-size: 28rpx;
					color: #999;
				}
			}

			.exchange-button {
				position: absolute;
				bottom: 10rpx;
				right: 10rpx;
				background-color: #FFD700;
				color: #333;
				font-size: 24rpx;
				padding: 6rpx 16rpx;
				border-radius: 30rpx;
				z-index: 2;
				box-shadow: 0 2rpx 8rpx rgba(255, 215, 0, 0.3);

				&:active {
					opacity: 0.8;
				}
			}
		}

		.yesterday-title {
			font-size: 28rpx;
			font-weight: bold;
			color: #333;
			margin-bottom: 20rpx;
		}

		.voucher-stats {
			display: grid;
			grid-template-columns: 1fr 1fr;
			grid-gap: 20rpx;
			margin-bottom: 30rpx;

			.voucher-item {
				.voucher-label {
					font-size: 26rpx;
					color: #666;
					margin-bottom: 10rpx;
				}

				.voucher-value {
					font-size: 30rpx;
					color: #333;
					font-weight: bold;
				}
			}
		}

		.points-info {
			margin-top: 20rpx;
			font-size: 28rpx;
			color: #333;

			.points-total {
				padding: 10rpx 0;
			}
		}

		.action-button {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 20rpx 0;
			margin-top: 20rpx; // 给按钮之间增加一些间距
			border-top: 1rpx solid #f0f0f0; // 可以添加一个分隔线
			font-size: 28rpx;
			color: #333;
			cursor: pointer;
			
			&.deduction-exchange-btn {
				justify-content: center;
				padding: 15rpx 0;
				margin-top: 10rpx;
				border-top: none;
				height: 90rpx;
				background-color: #FFCC00;
				color: #fff;
				font-size: 30rpx;
				font-weight: 500;
				text-align: center;
				margin-bottom: 30rpx;
				position: relative;
				border-radius: 10rpx;
				
				&::before {
					content: '';
					position: absolute;
					top: 0;
					left: 0;
					right: 0;
					height: 50%;
					background: linear-gradient(to bottom, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0));
					border-radius: 10rpx 10rpx 0 0;
				}
				
				&:active {
					opacity: 0.9;
				}
			}

			.action-button-content {
				display: flex;
				align-items: center;

				.iconfont {
					font-size: 36rpx; // 图标大小
					margin-right: 15rpx; // 图标和文字的间距
					color: var(--view-theme, #409EFF); // 使用主题色或自定义颜色
				}
			}

			.icon-xiangyou {
				font-size: 28rpx;
				color: #999;
			}
			
			&.withdraw-btn .action-button-content .iconfont {
				color: #4CAF50; /* 绿色图标 */
			}
			
			&.history-btn .action-button-content .iconfont {
				color: #2196F3; /* 蓝色图标 */
			}
			
			&:active {
				background-color: #F8F8F8;
			}
		}

		.activity-button {
			margin-top: 30rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 20rpx;
			background-color: #f8f8f8;
			border-radius: 10rpx;

			.activity-icon {
				color: #FFD700;
				margin-right: 10rpx;
			}
		}
	}
}
/* 收款码按钮 - 美化版 */
.payment-code-button {
	height: 100rpx;
	background: linear-gradient(to right, #FFBC00, #FFD700);
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 6rpx 20rpx rgba(255, 188, 0, 0.3);
	transition: all 0.3s;
	
	&:active {
		transform: scale(0.98);
		box-shadow: 0 2rpx 10rpx rgba(255, 188, 0, 0.2);
	}
	
	.payment-code-icon {
		margin-right: 20rpx;
		
		.iconfont {
			font-size: 50rpx;
			color: #FFFFFF;
		}
	}
	
	.payment-code-text {
		font-size: 32rpx;
		font-weight: bold;
		color: #FFFFFF;
	}
}

</style>