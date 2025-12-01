<template>
	<view class="order-container">
		<!-- 公告栏 - 添加滚动效果 -->
		<view class="notice-bar">
			<view class="notice-icon">
				<text class="iconfont icon-tongzhi"></text>
			</view>
			<swiper class="notice-swiper" vertical autoplay circular interval="3000" duration="1000">
				<swiper-item v-for="(item, index) in noticeList" :key="index">
					<view class="notice-content">
						<text>{{ item }}</text>
					</view>
				</swiper-item>
			</swiper>
		</view>

		<!-- 时间选择 -->
		<view class="date-selector">
			<view class="date-filter">
				<view class="current-date" @click="showDatePicker">
					<text class="year-text" v-if="datePickerTab === 'month'">{{ selectedYear }}-{{ selectedMonth }}</text>
					<text class="year-text" v-else>{{ customStartDate || '开始日期' }} 至 {{ customEndDate || '结束日期' }}</text>
					<text class="iconfont icon-xiangxia"></text>
				</view>
				<!-- <view class="filter-btn" @click="showFilterOptions">
					<text>筛选</text>
					<text class="iconfont icon-xiangxia"></text>
				</view> -->
			</view>
			
			<!-- 大月份显示 - 只在月份选择模式下显示 -->
			<view class="month-display" v-if="datePickerTab === 'month'">
				<text class="month-number">{{ selectedMonth }}</text>
				<text class="month-label">月</text>
				<!-- 如果需要显示当前月份 -->
				<!-- <text class="current-month-indicator" v-if="parseInt(selectedMonth) === currentMonth">当月</text> -->
			</view>
		</view>

		<!-- 订单统计 -->
		<view class="order-stats">
			<view class="stats-item">
				<view class="stats-value">¥{{ orderStats.pay_price || '0.00' }}</view>
				<view class="stats-label">支付金额</view>
			</view>
			<view class="stats-item">
				<view class="stats-value">¥{{ orderStats.handling_fee || '0.00' }}</view>
				<view class="stats-label">手续费</view>
			</view>
		</view>

		<!-- 收入明细 -->
		<view class="income-details">
			<view class="income-item">
				<view class="income-label">
					<text>实收</text>
					<text class="question-mark">?</text>
				</view>
				<view class="income-value">¥{{ orderStats.actualPrice || '0.00' }}</view>
			</view>
			<view class="income-item">
				<view class="income-label">
					<text>商家积分</text>
					<text class="question-mark">?</text>
				</view>
				<view class="income-value">¥{{ orderStats.integral || '0.00'}}</view>
			</view>
			<!-- <view class="income-item">
				<view class="income-label">
					<text>平台手续费</text>
					<text class="question-mark">?</text>
				</view>
				<view class="income-value">¥{{ orderStats.platformFee }}</view>
			</view> -->
		</view>

		<!-- 订单列表 -->
		<view class="order-list">
			<view class="order-item" v-for="(item, index) in orderList" :key="index" @click="goOrderDetail(item)">
				<view class="order-header">
					<view class="order-no">{{ item.title || '线下门店支付' }} - {{ item.order_id }}</view>
					<view class="order-status" :style="{ color: getStatusColor(item.status) }">
						已支付
					</view>
				</view>
				<view class="order-content">
					<view class="order-amount">¥{{ item.pay_price }}</view>
					<view class="order-time">{{ item.pay_time }}</view>
					<view class="order-desc">总价格: ¥{{ item.total_price }}</view>
				</view>
			</view>

			<!-- 空状态 -->
			<view class="empty-box" v-if="orderList.length === 0">
				<image src="/static/images/empty-order.png" mode="aspectFit"></image>
				<view class="empty-tip">暂无相关订单</view>
			</view>
		</view>

		<!-- 日期选择弹窗 -->
		<view class="date-picker-mask" v-if="showDatePickerPopup" @click="closeDatePicker"></view>
		<view class="date-picker-popup" v-if="showDatePickerPopup">
			<view class="date-picker-header">
				<view class="tab-group">
					<view class="tab-item" :class="{ active: datePickerTab === 'month' }" @click="switchDatePickerTab('month')">月份选择</view>
					<view class="tab-item" :class="{ active: datePickerTab === 'custom' }" @click="switchDatePickerTab('custom')">自定义</view>
				</view>
				<view class="close-btn" @click="closeDatePicker">×</view>
			</view>
			
			<!-- 修改日期选择器结构 -->
			<view class="date-picker-content" v-if="datePickerTab === 'month'">
			  <view class="picker-columns">
			    <!-- 年份选择器 -->
			    <scroll-view 
			      class="year-scroll" 
			      scroll-y
			      :scroll-top="yearScrollTop"
			      :scroll-with-animation="true"
			      :show-scrollbar="false"
			    >
			      <view 
			        class="year-item" 
			        v-for="year in yearList" 
			        :key="year"
			        :class="{ active: year === selectedYear }"
			        @tap="selectYear(year)"
			      >
			        {{ year }}年
			      </view>
			    </scroll-view>
			    
			    <!-- 月份选择器 -->
			    <scroll-view 
			      class="month-scroll" 
			      scroll-y
			      :scroll-top="monthScrollTop"
			      :scroll-with-animation="true"
			      :show-scrollbar="false"
			    >
			      <view 
			        class="month-item" 
			        v-for="month in 12" 
			        :key="month"
			        :class="{ active: month === parseInt(selectedMonth) }"
			        @tap="selectMonth(month)"
			      >
			        {{ month < 10 ? '0' + month : month }}月
			      </view>
			    </scroll-view>
			  </view>
			</view>
			
			<view class="date-picker-content" v-if="datePickerTab === 'custom'">
				<view class="custom-date-range">
					<view class="date-input">
						<text>开始日期</text>
						<picker mode="date" @change="onStartDateChange">
							<view class="picker-value">{{ customStartDate || '请选择' }}</view>
						</picker>
					</view>
					<view class="date-input">
						<text>结束日期</text>
						<picker mode="date" @change="onEndDateChange">
							<view class="picker-value">{{ customEndDate || '请选择' }}</view>
						</picker>
					</view>
				</view>
			</view>
			
			<view class="date-picker-footer">
				<view class="reset-btn" @click="resetDatePicker">重置</view>
				<view class="confirm-btn" @click="confirmDateSelection">确定</view>
			</view>
		</view>

		<!-- 底部导航栏 -->
		<view class="merchant-footer">
			<u-tabbar :value="1" @change="changeTab" :fixed="true" :placeholder="true" :safeAreaInsetBottom="true"
				activeColor="#FFD700">
				<u-tabbar-item text="首页" icon="home"></u-tabbar-item>
				<u-tabbar-item text="订单" icon="file-text"></u-tabbar-item>
			
				<!-- <u-tabbar-item text="我的店铺" icon="account"></u-tabbar-item> -->
			</u-tabbar>
		</view>
	</view>
</template>

<script>
import { mapGetters } from "vuex";
import { getOrderListApi } from "@/api/merchant"; // 假设有一个获取订单列表的API
export default {
	data() {
		return {
			mer_id: '',
			orderList: [],
			showDatePickerPopup: false,
			datePickerTab: 'month',
			selectedYear: new Date().getFullYear(),
			selectedMonth: String(new Date().getMonth() + 1).padStart(2, '0'),
			yearList: ['2021','2022','2023', '2024', '2025'],
			customStartDate: '',
			customEndDate: '',
			yearScrollTop: 0,
			monthScrollTop: 0,
			orderStats: {
				integral: '0.10',
				pay_price: '0.00',
				handling_fee: '0.08',
				actualPrice: '0.02',
				platformFee: '0.00'
			},
			noticeList: [
				'仅展示线下业务类型订单: 线下扫码',
				'新功能上线: 扫码支付更便捷',
				'订单数据每日0点更新'
			]
		}
	},
	computed: {
		...mapGetters(['currentMerchant']),
		
		// 添加一个计算属性获取当前月份
		currentMonth() {
			return new Date().getMonth() + 1;
		}
	},
	
	
	// 或者在onLoad中直接获取
	onLoad(options) {
	  if (options.mer_id) {
	    this.mer_id = options.mer_id;
	  } else if (this.currentMerchant && this.currentMerchant.mer_id) {
	    this.mer_id = this.currentMerchant.mer_id;
	  }
	  
	  // 获取当前月份
	  const currentMonth = new Date().getMonth() + 1;
	  console.log('当前月份:', currentMonth);
	  
	  this.getOrderList();
	  uni.setNavigationBarTitle({
	    title: '线下订单'
	  });
	},
	methods: {
		// 在methods中添加一个获取当前月份的月份方法
		getCurrentMonth() {
	  const now = new Date();
	  return now.getMonth() + 1; // 月份从0开始，所以需要+1
	},
	
		// 获取订单列表
		getOrderList() {
			// 显示加载中
			uni.showLoading({
				title: '加载中'
			});
			
			// 构建请求参数
			const params = {
				status: 2, // 已支付状态
			};
			
			// 根据选择的日期类型设置不同的参数
			if (this.datePickerTab === 'month') {
				if (this.selectedYear === new Date().getFullYear() && 
					parseInt(this.selectedMonth) === new Date().getMonth() + 1) {
					// 如果是当前月份，使用this month参数
					params.month = 'this month';
				} else {
					// 如果是其他月份，使用specify_month参数
					params.specify_month = `${this.selectedYear}-${this.selectedMonth}`;
				}
			} else if (this.datePickerTab === 'custom' && this.customStartDate && this.customEndDate) {
				// 自定义日期范围
				params.start = this.customStartDate;
				params.stop = this.customEndDate;
			}
			
			console.log('请求参数:', params);
			
			// 调用API获取订单列表
			getOrderListApi( this.mer_id ,params).then(res => {
				console.log('获取订单列表成功:', res);
				
				if (res.data) {
					// 处理订单统计数据
					if (res.data.order) {
						// 修正这里：将 res.data.order 赋值给 orderStats 而不是 orderStatistics
						this.orderStats = {
							pay_price: res.data.order.pay_price || '0.00',
							handling_fee: res.data.order.handling_fee || '0.00',
							actualPrice: res.data.order.actualPrice || '0.00',
							integral: res.data.order.integral || '0.00',
							platformFee: res.data.order.handling_fee || '0.00' // 平台手续费与handling_fee相同
						};
					}
					
					// 处理订单列表数据
					if (res.data.data && res.data.data.list) {
						this.orderList = res.data.data.list.map(item => {
							return {
								order_id: item.order_id,
								title: item.title || '线下门店支付',
								status: item.status,
								pay_price: item.pay_price || '0.00',
								total_price: item.total_price || '0.00',
								pay_time: item.pay_time || item.create_time
							};
						});
					} else {
						this.orderList = [];
					}
				}
			}).catch(err => {
				console.error('获取订单列表失败:', err);
				this.orderList = [];
				this.orderStats = {
					transactionAmount: '0.00',
					refundAmount: '0.00',
					actualIncome: '0.00',
					merchantPoints: '0.00',
					platformFee: '0.00'
				};
			}).finally(() => {
				uni.hideLoading();
			});
		},

		// 获取订单状态文本
		getStatusText(status) {
			const statusMap = {
				'0': '待付款',
				'1': '待发货',
				'2': '待收货',
				'3': '已完成',
				'-1': '已取消'
			};
			return statusMap[status] || '未知状态';
		},

		// 获取状态颜色
		getStatusColor(status) {
			const colorMap = {
				'0': '#FF9500',
				'1': '#2291F8',
				'2': '#00B578',
				'3': '#07C160',
				'-1': '#999999'
			};
			return colorMap[status] || '#666666';
		},

		// 查看订单详情
		goOrderDetail(item) {
			uni.navigateTo({
				url: `/pages/order_details/index?order_id=${item.order_id}` + '&orderType=offline' 
			});
			
		},
		
		// 显示筛选选项
		showFilterOptions() {
			uni.showToast({
				title: '筛选功能开发中',
				icon: 'none'
			});
		},
		
		// 显示日期选择器
		showDatePicker() {
			this.showDatePickerPopup = true;
		},
		
		// 关闭日期选择器
		closeDatePicker() {
			this.showDatePickerPopup = false;
		},
		
		// 切换日期选择器标签
		switchDatePickerTab(tab) {
			this.datePickerTab = tab;
		},
		
		// 选择年份
		selectYear(year) {
			this.selectedYear = year;
		},
		
		// 选择月份
		selectMonth(month) {
			this.selectedMonth = String(month).padStart(2, '0');
		},
		
		// 开始日期变化
		onStartDateChange(e) {
			this.customStartDate = e.detail.value;
		},
		
		// 结束日期变化
		onEndDateChange(e) {
			this.customEndDate = e.detail.value;
		},
		
		// 重置日期选择
		resetDatePicker() {
			if (this.datePickerTab === 'month') {
				this.selectedYear = new Date().getFullYear();
				this.selectedMonth = String(new Date().getMonth() + 1).padStart(2, '0');
			} else {
				this.customStartDate = '';
				this.customEndDate = '';
			}
		},
		
		// 确认日期选择
		confirmDateSelection() {
		    // 保存当前的日期选择模式
		    // 这样在关闭弹窗后，页面上的显示会根据当前模式来决定
		    
		    if (this.datePickerTab === 'month') {
		        console.log(`选择了${this.selectedYear}年${this.selectedMonth}月`);
		        // 这里可以调用接口获取对应月份的订单数据
		    } else if (this.customStartDate && this.customEndDate) {
		        console.log(`选择了自定义日期：${this.customStartDate} 至 ${this.customEndDate}`);
		        // 这里可以调用接口获取自定义日期范围的订单数据
		    }
		    this.closeDatePicker();
		    this.getOrderList();
		},

		// 切换底部导航
		changeTab(index) {
			// 获取当前商户ID
			const mer_id = this.mer_id || (this.currentMerchant ? this.currentMerchant.mer_id : '');
			
			switch (index) {
				case 0: // 首页
					uni.redirectTo({
						url: `/pages/merchant/index?mer_id=${mer_id}`
					});
					break;
				case 1: // 订单
					// 当前页面，不跳转
					break;
				// case 2: // 商品
				// 	uni.redirectTo({
				// 		url: `/pages/merchant/goods/index?mer_id=${mer_id}`
				// 	});
				// 	break;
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
.order-container {
	min-height: 100vh;
	background-color: #f8f8f8;
	padding-bottom: 100rpx;
}

.notice-bar {
	display: flex;
	align-items: center;
	background-color: #FFF9E6;
	padding: 15rpx 30rpx;
	
	.notice-icon {
		margin-right: 20rpx;
		color: #FF9500;
		font-size: 32rpx;
	}
	
	.notice-swiper {
		flex: 1;
		height: 60rpx;
	}
	
	.notice-content {
		font-size: 26rpx;
		color: #666;
		line-height: 60rpx;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
}

.date-selector {
	background-color: #fff;
	padding: 30rpx;
	
	.date-filter {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 30rpx;
		
		.current-date {
			display: flex;
			align-items: center;
			
			.year-text {
				font-size: 28rpx;
				color: #333;
				margin-right: 10rpx;
			}
		}
		
		.filter-btn {
			display: flex;
			align-items: center;
			font-size: 28rpx;
			color: #666;
			
			.iconfont {
				margin-left: 10rpx;
			}
		}
	}
	
	.month-display {
		display: flex;
		align-items: baseline;
		
		.month-number {
			font-size: 100rpx;
			font-weight: bold;
			color: #333;
			line-height: 1;
		}
		
		.month-label {
			font-size: 40rpx;
			color: #333;
			margin-left: 10rpx;
		}
	}
}

.order-stats {
	display: flex;
	background-color: #fff;
	padding: 30rpx;
	margin-top: 2rpx;
	
	.stats-item {
		flex: 1;
		text-align: center;
		
		.stats-value {
			font-size: 36rpx;
			font-weight: bold;
			color: #333;
			margin-bottom: 10rpx;
		}
		
		.stats-label {
			font-size: 26rpx;
			color: #666;
		}
	}
}

.income-details {
	background-color: #fff;
	padding: 30rpx;
	margin-top: 2rpx;
	
	.income-item {
		display: flex;
		justify-content: space-between;
		margin-bottom: 20rpx;
		
		&:last-child {
			margin-bottom: 0;
		}
		
		.income-label {
			font-size: 28rpx;
			color: #666;
			display: flex;
			align-items: center;
			
			.question-mark {
				display: inline-block;
				width: 30rpx;
				height: 30rpx;
				line-height: 30rpx;
				text-align: center;
				background-color: #eee;
				border-radius: 50%;
				font-size: 22rpx;
				color: #999;
				margin-left: 10rpx;
			}
		}
		
		.income-value {
			font-size: 28rpx;
			color: #333;
			font-weight: bold;
		}
	}
}

.order-list {
	padding: 20rpx;
	margin-top: 20rpx;
	
	.order-item {
		background-color: #fff;
		border-radius: 12rpx;
		margin-bottom: 20rpx;
		padding: 30rpx;
		
		.order-header {
			display: flex;
			justify-content: space-between;
			margin-bottom: 20rpx;
			
			.order-no {
				font-size: 28rpx;
				color: #333;
			}
			
			.order-status {
				font-size: 28rpx;
				font-weight: bold;
			}
		}
		
		.order-content {
			.order-amount {
				font-size: 40rpx;
				font-weight: bold;
				color: #333;
				margin-bottom: 10rpx;
			}
			
			.order-time {
				font-size: 24rpx;
				color: #999;
				margin-bottom: 10rpx;
			}
			
			.order-desc {
				font-size: 26rpx;
				color: #666;
			}
		}
	}
}

.empty-box {
	padding: 100rpx 0;
	text-align: center;
	
	image {
		width: 200rpx;
		height: 200rpx;
		margin-bottom: 20rpx;
	}
	
	.empty-tip {
		font-size: 28rpx;
		color: #999;
	}
}

.date-picker-mask {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: rgba(0, 0, 0, 0.5);
	z-index: 99;
}

.date-picker-popup {
	position: fixed;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: #fff;
	border-radius: 20rpx 20rpx 0 0;
	z-index: 100;
	
	.date-picker-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
		border-bottom: 1rpx solid #eee;
		
		.tab-group {
			display: flex;
			
			.tab-item {
				padding: 10rpx 30rpx;
				font-size: 28rpx;
				color: #666;
				position: relative;
				
				&.active {
					color: #333;
					font-weight: bold;
					
					&::after {
						content: '';
						position: absolute;
						bottom: -10rpx;
						left: 50%;
						transform: translateX(-50%);
						width: 40rpx;
						height: 4rpx;
						background-color: #FFD700;
					}
				}
			}
		}
		
		.close-btn {
			font-size: 40rpx;
			color: #999;
			padding: 0 20rpx;
		}
	}
	
	.date-picker-content {
		padding: 30rpx;
		max-height: 600rpx;
		overflow-y: hidden; /* 修改为hidden，防止整体滚动 */
		
		.picker-columns {
			display: flex;
			height: 400rpx;
			
			.year-scroll, .month-scroll {
				flex: 1;
				height: 100%;
				/* 添加以下样式防止触发下拉刷新 */
				touch-action: pan-y;
				-webkit-overflow-scrolling: touch;
			}
			
			.year-item, .month-item {
				text-align: center;
				padding: 30rpx 0;
				font-size: 28rpx;
				color: #333;
				
				&.active {
					color: #FFD700;
					font-weight: bold;
					font-size: 32rpx;
				}
			}
		}
		
		.custom-date-range {
			.date-input {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 20rpx 0;
				border-bottom: 1rpx solid #eee;
				
				text {
					font-size: 28rpx;
					color: #333;
				}
				
				.picker-value {
					font-size: 28rpx;
					color: #666;
				}
			}
		}
	}
	
	.date-picker-footer {
		display: flex;
		padding: 20rpx;
		border-top: 1rpx solid #eee;
		
		.reset-btn, .confirm-btn {
			flex: 1;
			height: 80rpx;
			line-height: 80rpx;
			text-align: center;
			font-size: 30rpx;
			border-radius: 40rpx;
		}
		
		.reset-btn {
			background-color: #f5f5f5;
			color: #666;
			margin-right: 20rpx;
		}
		
		.confirm-btn {
			background-color: #FFD700;
			color: #fff;
		}
	}
}

.merchant-footer {
	position: fixed;
	bottom: 0;
	left: 0;
	width: 100%;
	z-index: 99;
}
.picker-columns {
  display: flex;
  height: 400rpx;
  
  .year-scroll, .month-scroll {
    flex: 1;
    height: 100%;
  }
  
  .year-item, .month-item {
    text-align: center;
    padding: 30rpx 0;
    font-size: 28rpx;
    color: #333;
    
    &.active {
      color: #FFD700;
      font-weight: bold;
      font-size: 32rpx;
    }
  }
}
</style>