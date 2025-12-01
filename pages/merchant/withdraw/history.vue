<template>
	<view :style="viewColor" class="withdrawal-history-page">
		<!-- <view class="header">
			<text class="title">提现记录</text>
		</view> -->

		<scroll-view scroll-y="true" class="scroll-view" @scrolltolower="handleLoadMore" lower-threshold="50">
			<view v-if="loading && records.length === 0" class="loading-container">
				<uni-load-more status="loading" :show-icon="true" iconType="snow"></uni-load-more>
			</view>
			<view v-else-if="records.length === 0 && !loading" class="empty-container">
				<text class="empty-text">暂无提现记录</text>
			</view>
			<view v-else class="record-list">
				<view v-for="(record, index) in records" :key="index" class="record-item">
					<view class="item-header">
						<text class="amount">提现金额: ¥{{ record.extract_money }}</text>
						<text :class="['status', getStatusClass(record.status)]">{{ formatStatus(record.status) }}</text>
					</view>
					<view class="item-body">
						<text class="info">提现方式: {{ record.financial_type_text }}</text>
						<text class="info">申请时间: {{ formatDate(record.create_time) }}</text>
					</view>
					<view v-if="record.status === -1 && record.fail_msg" class="item-footer error-message">
						<text>失败原因: {{ record.fail_msg }}</text>
					</view>
				</view>
				<uni-load-more v-if="records.length > 0" :status="loadMoreStatus" :show-icon="true" iconType="snow"></uni-load-more>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	import { mapGetters } from "vuex";
	// 导入您的API方法
	import { withdrawLst } from '@/api/merchant'; // 确保路径正确

	export default {
		data() {
			return {
				records: [],
				loading: true,
				page: 1,
				limit: 15,
				hasMore: true,
				loadMoreStatus: 'more', // more, loading, noMore
				mer_id: '',
			};
		},
		computed: {
			...mapGetters(['isLogin', 'viewColor'])
		},
		onLoad(options) {
			if (!this.isLogin) {
				// toLogin(); // 根据您的项目登录逻辑处理
				uni.showToast({
					title: '请先登录',
					icon: 'none',
					duration: 2000,
					complete: () => {
						// uni.navigateTo({ url: '/pages/login/index' }); // 跳转到登录页
					}
				});
				return;
			}
			this.mer_id = uni.getStorageSync('mer_id') || (options && options.mer_id);
			this.fetchRecords(true);
		},
		onPullDownRefresh() {
			this.fetchRecords(true, () => {
				uni.stopPullDownRefresh();
			});
		},
		methods: {
			getFinancialTypeText(financialType) {
				switch (parseInt(financialType)) {
					case 1: return '银行卡';
					case 2: return '微信';
					case 3: return '支付宝';
					default: return '未知方式';
				}
			},
			async fetchRecords(isRefresh = false, callback) {
				if (isRefresh) {
					this.page = 1;
					this.records = [];
					this.hasMore = true;
					this.loadMoreStatus = 'loading';
					this.loading = true;
				}

				if (!this.hasMore || (this.loadMoreStatus === 'loading' && !isRefresh)) {
					if(callback) callback();
					return;
				}

				this.loadMoreStatus = 'loading';

				try {
					const params = {
						mer_id: this.mer_id,
						page: this.page,
						limit: this.limit
					};
					
					const response = await withdrawLst(params); // 调用真实API

					if (response && response.data && response.data.list) {
						const newRecords = response.data.list.map(record => {
							return {
								...record,
								// financial_type_text 已经由后端提供，或者在这里转换
								financial_type_text: this.getFinancialTypeText(record.financial_type),
								// 将接口中的 refusal 映射到 fail_msg
								fail_msg: record.status === -1 ? record.refusal : null,
							};
						});

						if (isRefresh) {
							this.records = newRecords;
						} else {
							this.records = this.records.concat(newRecords);
						}
						
						// 判断是否还有更多数据，可以根据 count 和当前已加载数量比较
						// 或者简单地判断返回的 list 长度是否小于 limit
						this.hasMore = newRecords.length >= this.limit; 
						this.loadMoreStatus = this.hasMore ? 'more' : 'noMore';
						
						if (this.hasMore) {
							this.page++;
						}
					} else {
						this.hasMore = false;
						this.loadMoreStatus = 'noMore';
					}
				} catch (error) {
					console.error("获取提现记录失败:", error);
					this.loadMoreStatus = 'more'; // 允许重试
					uni.showToast({
						title: '加载失败，请稍后重试',
						icon: 'none'
					});
				} finally {
					this.loading = false;
					if(callback) callback();
				}
			},
			handleLoadMore() {
				if (this.hasMore && this.loadMoreStatus !== 'loading') {
					this.fetchRecords();
				}
			},
			formatStatus(status) {
				switch (parseInt(status)) { // 确保比较的是数字
					case 0: return '处理中'; // 接口定义：审核0待审核
					case 1: return '提现成功'; // 接口定义：1通过
					case -1: return '提现失败'; // 接口定义：-1 未通过
					default: return '未知状态';
				}
			},
			getStatusClass(status) {
				switch (status) {
					case 0: return 'status-pending';
					case 1: return 'status-success';
					case -1: return 'status-failed';
					default: return '';
				}
			},
			formatDate(timestamp) {
				if (!timestamp) return '';
				const date = new Date(timestamp);
				// 简单格式化，您可以根据需要使用更复杂的日期格式化库
				return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
			}
		}
	}
</script>

<style lang="scss" scoped>
	.withdrawal-history-page {
		display: flex;
		flex-direction: column;
		height: 100vh;
		background-color: #f5f5f5;
	}

	.header {
		background-color: var(--view-theme, #409EFF); // 使用CSS变量或默认颜色
		color: white;
		text-align: center;
		padding: 30rpx 0;
		font-size: 36rpx;
		// 如果使用uni-nav-bar，这部分可以省略或调整
	}

	.scroll-view {
		flex: 1;
		overflow-y: auto;
	}

	.loading-container, .empty-container {
		display: flex;
		justify-content: center;
		align-items: center;
		padding-top: 100rpx;
		color: #999;
	}
	
	.empty-text {
		font-size: 30rpx;
	}

	.record-list {
		padding: 20rpx;
	}

	.record-item {
		background-color: #ffffff;
		border-radius: 16rpx;
		padding: 24rpx;
		margin-bottom: 20rpx;
		box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);

		.item-header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 16rpx;

			.amount {
				font-size: 32rpx;
				font-weight: bold;
				color: #333;
			}

			.status {
				font-size: 28rpx;
				padding: 6rpx 12rpx;
				border-radius: 8rpx;
				font-weight: 500;

				&.status-pending {
					color: #ffa500; // 橙色
					background-color: #fff3e0;
				}
				&.status-success {
					color: #4caf50; // 绿色
					background-color: #e8f5e9;
				}
				&.status-failed {
					color: #f44336; // 红色
					background-color: #ffebee;
				}
			}
		}

		.item-body {
			font-size: 26rpx;
			color: #666;
			line-height: 1.6;

			.info {
				display: block;
				&:not(:last-child) {
					margin-bottom: 8rpx;
				}
			}
		}
		
		.item-footer {
			margin-top: 16rpx;
			font-size: 24rpx;
			&.error-message {
				color: #f44336;
				background-color: #ffebee;
				padding: 10rpx;
				border-radius: 8rpx;
			}
		}
	}
</style>