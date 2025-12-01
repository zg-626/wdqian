<template>
	<view class="goods-container">
		<!-- 搜索栏 -->
		<view class="search-box">
			<view class="search-input">
				<text class="iconfont icon-sousuo"></text>
				<input type="text" v-model="keyword" placeholder="搜索商品名称" @confirm="searchGoods" />
				<text class="clear-btn" v-if="keyword" @click="keyword = ''">×</text>
			</view>
			<view class="search-btn" @click="searchGoods">搜索</view>
		</view>

		<!-- 筛选栏 -->
		<view class="filter-box">
			<view class="filter-item" :class="{ active: sortType === 'all' }" @click="changeSort('all')">全部</view>
			<view class="filter-item" :class="{ active: sortType === 'sales' }" @click="changeSort('sales')">销量</view>
			<view class="filter-item" :class="{ active: sortType === 'price' }" @click="changeSort('price')">
				价格
				<text class="sort-icon" v-if="sortType === 'price'">
					<text class="up" :class="{ active: priceSort === 'asc' }">▲</text>
					<text class="down" :class="{ active: priceSort === 'desc' }">▼</text>
				</text>
			</view>
			<view class="filter-item" :class="{ active: sortType === 'time' }" @click="changeSort('time')">最新</view>
		</view>

		<!-- 商品列表 -->
		<view class="goods-list">
			<view class="goods-item" v-for="(item, index) in goodsList" :key="index" @click="goGoodsDetail(item)">
				<view class="goods-img">
					<image :src="item.image" mode="aspectFill"></image>
					<view class="status-tag" v-if="item.status === 0">已下架</view>
				</view>
				<view class="goods-info">
					<view class="goods-name">{{ item.store_name }}</view>
					<view class="goods-price">
						<text class="price">¥{{ item.price }}</text>
						<text class="sales">销量: {{ item.sales }}</text>
					</view>
					<view class="goods-btns">
						<view class="btn edit" @click.stop="editGoods(item)">编辑</view>
						<view class="btn" :class="item.status === 1 ? 'down' : 'up'" @click.stop="changeStatus(item)">
							{{ item.status === 1 ? '下架' : '上架' }}
						</view>
					</view>
				</view>
			</view>

			<!-- 空状态 -->
			<view class="empty-box" v-if="goodsList.length === 0">
				<image src="/static/images/empty-goods.png" mode="aspectFit"></image>
				<view class="empty-tip">暂无商品数据</view>
			</view>
		</view>

		<!-- 添加商品按钮 -->
		<view class="add-btn" @click="addGoods">
			<text class="iconfont icon-tianjia"></text>
		</view>

		<!-- 底部导航栏 -->
		<view class="merchant-footer">
			<u-tabbar :value="2" @change="changeTab" :fixed="true" :placeholder="true" :safeAreaInsetBottom="true"
				activeColor="#FFD700">
				<u-tabbar-item text="首页" icon="home"></u-tabbar-item>
				<u-tabbar-item text="订单" icon="file-text"></u-tabbar-item>
				
				<u-tabbar-item text="我的店铺" icon="account"></u-tabbar-item>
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
export default {
	data() {
		return {
			keyword: '',
			sortType: 'all',
			priceSort: 'asc',
			goodsList: [
				{
					id: 1,
					store_name: '2023新款夏季连衣裙',
					image: '/static/images/product1.png',
					price: 99.00,
					sales: 256,
					status: 1
				},
				{
					id: 2,
					store_name: '时尚百搭T恤',
					image: '/static/images/product2.png',
					price: 69.90,
					sales: 189,
					status: 1
				},
				{
					id: 3,
					store_name: '高端商务休闲鞋',
					image: '/static/images/product3.png',
					price: 288.00,
					sales: 78,
					status: 0
				},
				{
					id: 4,
					store_name: '儿童益智玩具套装',
					image: '/static/images/product4.png',
					price: 122.50,
					sales: 320,
					status: 1
				}
			]
		}
	},
	onLoad(options) {
		if (options.mer_id) {
			this.mer_id = options.mer_id;
			this.getGoodsList();
		}

		uni.setNavigationBarTitle({
			title: '商品管理'
		});
	},
	methods: {
		// 获取商品列表
		getGoodsList() {
			// 实际项目中应该调用接口获取商品数据
			console.log('获取商品列表，商户ID:', this.mer_id);
		},

		// 搜索商品
		searchGoods() {
			console.log('搜索商品:', this.keyword);
			// 实际项目中应该调用接口搜索商品
		},

		// 切换排序方式
		changeSort(type) {
			if (type === this.sortType) {
				if (type === 'price') {
					this.priceSort = this.priceSort === 'asc' ? 'desc' : 'asc';
				}
			} else {
				this.sortType = type;
				if (type === 'price') {
					this.priceSort = 'asc';
				}
			}

			// 根据排序重新获取数据
			this.getGoodsList();
		},

		// 查看商品详情
		goGoodsDetail(item) {
			uni.navigateTo({
				url: `/pages/goods_details/index?id=${item.id}`
			});
		},

		// 编辑商品
		editGoods(item) {
			uni.navigateTo({
				url: `/pages/merchant/goods/edit?id=${item.id}`
			});
		},

		// 修改商品状态
		changeStatus(item) {
			const newStatus = item.status === 1 ? 0 : 1;
			const statusText = newStatus === 1 ? '上架' : '下架';

			uni.showModal({
				title: '提示',
				content: `确定要${statusText}该商品吗？`,
				success: (res) => {
					if (res.confirm) {
						// 实际项目中应该调用接口修改商品状态
						item.status = newStatus;
						uni.showToast({
							title: `${statusText}成功`,
							icon: 'success'
						});
					}
				}
			});
		},

		// 添加商品
		addGoods() {
			uni.navigateTo({
				url: '/pages/merchant/goods/add'
			});
		},

		// 切换底部导航
		changeTab(index) {
			 // 获取当前商户ID
  const mer_id = this.mer_id;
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
				case 2: // 商品
					// 当前页面，不跳转
					break;
				case 3: // 我的店铺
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
.goods-container {
	min-height: 100vh;
	background-color: #f5f5f5;
	padding-bottom: 100rpx;
}

.search-box {
	display: flex;
	align-items: center;
	padding: 20rpx;
	background-color: #fff;

	.search-input {
		flex: 1;
		height: 70rpx;
		background-color: #f5f5f5;
		border-radius: 35rpx;
		display: flex;
		align-items: center;
		padding: 0 30rpx;

		.iconfont {
			font-size: 30rpx;
			color: #999;
			margin-right: 10rpx;
		}

		input {
			flex: 1;
			height: 70rpx;
			font-size: 28rpx;
		}

		.clear-btn {
			width: 40rpx;
			height: 40rpx;
			line-height: 40rpx;
			text-align: center;
			color: #999;
			font-size: 32rpx;
		}
	}

	.search-btn {
		width: 100rpx;
		height: 70rpx;
		line-height: 70rpx;
		text-align: center;
		font-size: 28rpx;
		color: #2291F8;
	}
}

.filter-box {
	display: flex;
	background-color: #fff;
	padding: 20rpx 0;
	margin-bottom: 20rpx;

	.filter-item {
		flex: 1;
		text-align: center;
		font-size: 28rpx;
		color: #666;
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;

		&.active {
			color: #2291F8;
			font-weight: bold;
		}

		.sort-icon {
			display: flex;
			flex-direction: column;
			margin-left: 6rpx;
			line-height: 1;

			.up,
			.down {
				font-size: 16rpx;
				height: 16rpx;
				color: #999;

				&.active {
					color: #2291F8;
				}
			}
		}
	}
}

.goods-list {
	padding: 0 20rpx;

	.goods-item {
		display: flex;
		background-color: #fff;
		border-radius: 12rpx;
		margin-bottom: 20rpx;
		overflow: hidden;

		.goods-img {
			width: 200rpx;
			height: 200rpx;
			position: relative;

			image {
				width: 100%;
				height: 100%;
			}

			.status-tag {
				position: absolute;
				top: 0;
				left: 0;
				background-color: rgba(0, 0, 0, 0.5);
				color: #fff;
				font-size: 22rpx;
				padding: 4rpx 10rpx;
			}
		}

		.goods-info {
			flex: 1;
			padding: 20rpx;
			display: flex;
			flex-direction: column;
			justify-content: space-between;

			.goods-name {
				font-size: 28rpx;
				color: #333;
				line-height: 1.4;
				margin-bottom: 10rpx;
				display: -webkit-box;
				-webkit-box-orient: vertical;
				-webkit-line-clamp: 2;
				overflow: hidden;
			}

			.goods-price {
				display: flex;
				justify-content: space-between;
				align-items: center;
				margin-bottom: 20rpx;

				.price {
					font-size: 32rpx;
					color: #FF5722;
					font-weight: bold;
				}

				.sales {
					font-size: 24rpx;
					color: #999;
				}
			}

			.goods-btns {
				display: flex;

				.btn {
					padding: 10rpx 20rpx;
					border-radius: 30rpx;
					font-size: 24rpx;
					margin-right: 20rpx;

					&.edit {
						background-color: #f5f5f5;
						color: #666;
					}

					&.up {
						background-color: #2291F8;
						color: #fff;
					}

					&.down {
						background-color: #FF9500;
						color: #fff;
					}
				}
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

.add-btn {
	position: fixed;
	right: 30rpx;
	bottom: 150rpx;
	width: 100rpx;
	height: 100rpx;
	background-color: #2291F8;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 4rpx 20rpx rgba(34, 145, 248, 0.3);

	.iconfont {
		font-size: 50rpx;
		color: #fff;
	}
}

.merchant-footer {
	position: fixed;
	bottom: 0;
	left: 0;
	width: 100%;
	z-index: 99;
}
</style>