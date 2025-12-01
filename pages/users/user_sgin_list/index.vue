<template>
	<view :style="viewColor">
		<view class='sign-record'>
		 <view class='list' v-for="(item,index) in signList" :key="index">
			<view class='item'>
			 <view class='data'>{{item.month}}</view>
			 <view class='listn'>
				<view class='itemn acea-row row-between-wrapper' v-for="(itemn,indexn) in item.list" :key="indexn">
					<view>
						<view class='name line1'>{{itemn.title}}</view>
						<view>{{itemn.create_time}}</view>
				 </view>
				 <view class='num t-color'>+{{itemn.number}}</view>
				</view>
			 </view>
			</view>
		 </view>
		 <view class='loadingicon acea-row row-center-wrapper'>
				<text class='loading iconfont icon-jiazai' :hidden='loading==false'></text>{{loadtitle}}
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
	import { getSignMonthList } from '@/api/user.js';
  import { mapGetters } from "vuex";
	import { toLogin } from '@/libs/login.js';
	export default {
		components: {},
		data() {
			return {
				loading:false,
				loadend:false,
				loadtitle:'加载更多',
				page:1,
				limit:8,
				signList:[],
			};
		},
		computed: mapGetters(['isLogin','viewColor']),
		onLoad(){
			if(this.isLogin){
				this.getSignMoneList();
			}else{
				toLoign()
			}
		},
		onReachBottom: function () {
		    this.getSignMoneList();
		  },
		methods: {
			  /**
			     * 获取签到记录列表
			    */
			    getSignMoneList:function(){
			      let that=this;
			      if(that.loading) return;
			      if(that.loadend) return;
				  that.loading = true;
				  that.loadtitle = "";
			      getSignMonthList({ page: that.page, limit: that.limit }).then(res=>{
			        let list = res.data;
			        let loadend = list.length < that.limit;
			        that.signList = that.$util.SplitArray(list, that.signList);
					that.$set(that,'signList',that.signList);
					that.loadend = loadend;
					that.loading = false;
					that.loadtitle = loadend ? "哼😕~我也是有底线的~" : "加载更多"
			      }).catch(err=>{
					that.loading = false;
					that.loadtitle = '加载更多';
			      });
			    },
		}
	}
</script>
<style>
.sign-record .list .item .data{height:80rpx;line-height:80rpx;padding:0 30rpx;font-size:24rpx;color:#666;}
.sign-record .list .item .listn{background-color:#fff;font-size:24rpx;color:#999;}
.sign-record .list .item .listn .itemn{height:120rpx;border-bottom:1rpx solid #eee;padding-right:30rpx;margin-left:30rpx;}
.sign-record .list .item .listn .itemn .name{width:390rpx;font-size:28rpx;color:#282828;margin-bottom:10rpx;}
.sign-record .list .item .listn .itemn .num{font-size:36rpx;font-family: 'Guildford Pro';color:#16ac57;}
	.t-color{color:var(--view-theme)!important;}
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
</style>
