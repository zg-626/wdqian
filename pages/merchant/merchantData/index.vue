<template>
	<view :style="viewColor">
		<view class='commission-details'>
			<view class='promoterHeader'>
				<timeSlot @changeTime="changeTime"></timeSlot>
			</view>
			<view class='sign-record'>
				<block v-for="(item,index) in recordList" :key="index" v-if="recordList.length>0">
					<view class='list'>
						<view class='item'>
							<view class='listn'>
								<view class='itemn acea-row row-between-wrapper'>
									<view>
										<view class='name line1'>{{item.title}}</view>
										<view>{{item.create_time}}</view>
									</view>
									<view class='nums' v-if="item.pm==0">-{{item.number}}</view>
									<view class='nums p-color acea-row row-between-wrapper' v-else>
										<text v-if="item.status == 0" class="item-label">冻结中</text>
										+{{item.number}}
									</view>
								</view>
							</view>
						</view>
					</view>
				</block>
				<view v-if="recordList.length == 0">
					<emptyPage :title="'暂无' + name + '~'"></emptyPage>
				</view>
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
	import {
		coupon_list,
		spreadInfo
	} from '@/api/user.js';
    import {merchantData} from '@/api/merchant.js';
	import { mapGetters } from "vuex";
	import emptyPage from '@/components/emptyPage.vue';
	import timeSlot from '@/components/timeSlot/index.vue';
	import { toLogin } from '@/libs/login.js';
	export default {
		components: {
			emptyPage,
			timeSlot
		},
		data() {
			return {
				name: '抵用券记录',
				page: 1,
				limit: 12,
				recordList: [],
				status: false,
				userInfo:'',
				times: [],
				start: "",
				stop: "",
				mer_id: "",
				type: "deduction" // 默认显示抵用券记录
			};
		},
		computed: mapGetters(['isLogin','viewColor']),
		onLoad(options) {
			if (!this.isLogin) {
				toLogin();
			}
			
			// 接收传递的参数
			if (options.mer_id) {
				this.mer_id = options.mer_id;
			}
			
			if (options.type) {
				this.type = options.type;
				// 根据类型设置页面标题
				switch(this.type) {
					case 'deduction':
						this.name = '抵用券记录';
						uni.setNavigationBarTitle({
							title: '抵用券记录'
						});
						break;
					case 'integral':
						this.name = '积分记录';
						uni.setNavigationBarTitle({
							title: '积分记录'
						});
						break;
					case 'balance':
						this.name = '余额记录';
						uni.setNavigationBarTitle({
							title: '余额记录'
						});
						break;
				}
			}
			
			// 初始化数据
			this.searchSubmitValue();
		},

		methods: {
			spreadInfo(){
				spreadInfo().then(res => {
					this.userInfo = res.data;
				});
			},
			changeTime(time) {
				this.start = time.start;
				this.stop = time.stop;
				this.searchSubmitValue();
			},
			searchSubmitValue() {
				this.page = 1;
				this.limit = 20;
				this.status = false;
				this.$set(this, 'recordList', []);
				this.$set(this, 'times', []);
				this.getRecordList();
			},
			getRecordList: function() {
				let that = this;
				let page = that.page;
				let limit = that.limit;
				let status = that.status;
				let start = that.start;
				let stop = that.stop;
				let recordList = that.recordList;
				let recordListNew = [];
				
				if (status == true) return;
				
				// 根据type确定category参数
				let category = 'coupon_amount'; // 默认为抵用券
				
				if (this.type === 'integral') {
					category = 'mer_integral';
				} else if (this.type === 'balance') {
					category = 'mer_lock_money';
				} else if (this.type === 'deduction') {
					category = 'coupon_amount';
				}
				
				// 统一使用merchantData接口
				merchantData({
					page: page,
					limit: limit,
					start: start,
					stop: stop,
					mer_id: this.mer_id,
					category: category // 使用category参数
				}).then(res => {
					let len = res.data.list.length;
					let recordListData = res.data.list;
					recordListNew = recordList.concat(recordListData);
					that.status = limit > len;
					that.page+=1;
					that.$set(that, 'recordList', recordListNew);
				});
			}
		},
		onReachBottom: function() {
			this.getRecordList();
		}
	}
</script>

<style scoped lang="scss">
.sign-record .list .item .data{height:80rpx;line-height:80rpx;padding:0 30rpx;font-size:24rpx;color:#666;}
.sign-record .list .item .listn{background-color:#fff;font-size:24rpx;color:#999;}
.sign-record .list .item .listn .itemn{height:120rpx;border-bottom:1rpx solid #eee;padding-right:30rpx;margin-left:30rpx;}
.sign-record .list .item .listn .itemn .name{width:390rpx;font-size:28rpx;color:#282828;margin-bottom:10rpx;}
.sign-record .list .item .listn .itemn .num{font-size:36rpx;font-family: 'Guildford Pro';color:#16ac57;}
.sign-record .list .item .data {
	height: 80rpx;
	line-height: 80rpx;
	padding: 0 30rpx;
	font-size: 24rpx;
	color: #666
}
.sign-record .list .item .listn {
	background-color: #fff;
	font-size: 24rpx;
	color: #999
}
.sign-record .list .item .listn .itemn {
	height: 120rpx;
	border-bottom: 1rpx solid #eee;
	padding-right: 30rpx;
	margin-left: 30rpx
}
.sign-record .list .item .listn .itemn .name {
	width: 390rpx;
	font-size: 28rpx;
	color: #282828;
	margin-bottom: 10rpx
}
.sign-record .list .item .listn .itemn .num {
	font-size: 36rpx;
	color: #16ac57
}
	.promoterHeader{
		background-image: linear-gradient(to right, var(--view-bntColor21) 0%, var(--view-bntColor22) 100%);
	}
	.sign-record{
		margin-top: 14rpx;
	}
	.commission-details .promoterHeader .headerCon .money {
		font-size: 36rpx;
	}
	.p-color {
		color: var(--view-priceColor);
	}
	.commission-details .listn .nums {
		font-size: 32rpx;
		font-weight: bold;
	}
	.message{
		font-size: 18rpx;
		color: #fc4141;
	}
	.item-label{
		font-size: 18rpx;
		display: flex;
		width: 76rpx;
		height: 26rpx;
		text-align: center;
		justify-content: center;
		background-color: var(--view-bgColor);
		margin-right: 6rpx;
		font-weight: normal;
	}
</style>
