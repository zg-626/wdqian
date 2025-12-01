<template>
	<view :style="viewColor">
		<view class='product-con'>
			<!-- #ifdef H5 -->
			<view class="head-wrapper" :style="'top:'+statusBarHeight">
				<view class="head-menu">
					<view class='iconfont icon-xiangzuo' @click.native="returns"></view>
					<view class="iconfont icon-shouye4" @click.native="goHome"></view>
				</view>
			</view>
			<!-- #endif -->
			<scroll-view :scroll-top="scrollTop" scroll-y='true' scroll-with-animation="true"
				:style="'height:'+height+'px;'" @scroll="scroll">
				<view id="past0">
					<productConSwiper :imgUrls='imgUrls'></productConSwiper>
					<view class='nav acea-row row-between-wrapper'>
						<view class="share acea-row row-between row-bottom">
							<view class="money">
								<image :src="`${domain}/static/images/jf-point.png`" mode=""></image>
								<view class="price-count">
									<text class="num">{{storeInfo.ot_price || 0}}</text> 
									<text>积分</text><text v-if="storeInfo.price > 0">+{{storeInfo.price}}元</text>
								</view>
								
							</view>
							<view></view>
						</view>
					</view>
					<view class='wrapper'>
						<view class='introduce acea-row row-between'>
							<view> {{storeInfo.store_name}}</view>
						</view>
						<view class='label acea-row row-middle'>
							<view class='stock'>市场价：￥{{storeInfo.cost}}</view>
							<view class='stock'>库存:
								{{ storeInfo.stock}}
							</view>
							<view class='stock'>已兑换：{{storeInfo.sales}}
							</view>
						</view>
					</view>
					<view class="attribute" v-if='attribute.productAttr.length' @tap='selecAttr'>
						<view class='acea-row row-between-wrapper df'>
							<view><text class='atterTxt line1'>{{attr}}：{{attrValue}}</text></view>
							<view class='iconfont icon-jiantou'></view>
						</view>
						<view class="acea-row row-between-wrapper" style="margin-top:7px;padding-left:55px;" v-if="skuArr.length > 1">
							<view class="flex">
								<image :src="item.image" v-for="(item,index) in skuArr.slice(0,4)" :key="index" class="attrImg"></image>
							</view>
							<view class="switchTxt">共{{skuArr.length}}种规格可选</view>
						</view>
					</view>
				</view>
				<view class='product-intro' id="past2">
					<view class='title'>产品介绍</view>
					<view class='conter'>
						<jyf-parser :html="storeInfo.description" ref="article" :tag-style="tagStyle"></jyf-parser>
					</view>
				</view>
			</scroll-view>
			<view class='footer acea-row row-between-wrapper'>
				<navigator hover-class="none" class="item" url="/pages/points_mall/index">
					<view class="iconfont icon-jifenshangcheng"></view>
					<view class="p_center">积分商城</view>
				</navigator>
				
				<view class="bnt acea-row"
					v-if="attribute.productSelect.stock>0">
					<view class="buy bnts" @tap="goCat">立即兑换</view>
				</view>
				<view class="bnt acea-row" v-else>
					<view class="bnts no-goods">无法兑换</view>
				</view>
			</view>
		</view>
		<product-window :attr='attribute' :limitCount='limitNum' :cusPreviewImg='1' :type="'points'" :domain="domain" :isShow="1" @myevent="onMyEvent" @ChangeAttr="ChangeAttr"
			@attrVal="attrVal" @iptCartNum="iptCartNum" @getImg="showImg" id="product-window"></product-window>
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
	const app = getApp();
	var statusBarHeight = uni.getSystemInfoSync().statusBarHeight + 'px';
	import { mapGetters } from "vuex";
	import { getIntegralProductDetail } from '@/api/points_mall.js';
	import { postCartAdd } from '@/api/store.js';
	import productConSwiper from '@/components/productConSwiper/index.vue'
  import productWindow from '@/components/productWindow';
	import cusPreviewImg from '@/components/cusPreviewImg';
	import parser from "@/components/jyf-parser/jyf-parser";
	import { imageBase64 } from "@/api/public";
	import { toLogin } from '@/libs/login.js';
	import { silenceBindingSpread } from "@/utils";
	import { getUserInfo } from '@/api/user.js';
	import {HTTP_REQUEST_URL} from '@/config/app';
	export default {
		computed: mapGetters(['uid','isLogin','viewColor','keyColor']),
		data() {
			return {
				dataShow: 0,
				id: 0,
				time: 0,
				storeInfo: [],
				imgUrls: [],
				domain:HTTP_REQUEST_URL,
				statusBarHeight: statusBarHeight, //系统导航条高度
				parameter: {
					'navbar': '1',
					'return': '1',
					'title': '抢购详情页',
					'color': false
				},
				attribute: {
					cartAttr: false,
					productAttr: [],
					productSelect: {}
				},
				productValue: [],
				isOpen: false,
				attr: '请选择',
				attrValue: '',
				status: 1,
				iShidden: false,
				limitNum: 0, //限制本属性产品的个数；
				iSplus: false,
				replyCount: 0, //总评论数量
				reply: [], //评论列表
				replyChance: 0,
				navH: "",
				navList: ['商品', '详情'],
				opacity: 0,
				scrollY: 0,
				topArr: [],
				toView: '',
				height: 0,
				heightArr: [],
				lock: false,
				scrollTop: 0,
				tagStyle: {
					img: 'width:100%;display:block;',
					table: 'width:100%',
					video: 'width:100%'
				},
				navActive: 0,
				meunHeight: 0,
				backH: '',
				posters: false,
				weixinStatus: false,
				posterImageStatus: false,
				storeImage: '', //海报产品图
				PromotionCode: '', //二维码图片
				posterImage: '', //海报路径
				actionSheetHidden: false,
				cart_num: 1,
				returnShow: true,
				H5ShareBox: false, //公众号分享图片
				routineContact: 0,
				selectSku:{},
				skuArr:[]
			}
		},
		components: {
			productConSwiper,
			productWindow,
			cusPreviewImg,
			"jyf-parser": parser,
		},
		/**
		 * 用户点击右上角分享
		 */
		// #ifdef MP
		onShareAppMessage: function() {
			let that = this;
			that.$set(that, 'actionSheetHidden', !that.actionSheetHidden);
			return {
				title: that.storeInfo.store_name || '',
				imageUrl: that.storeInfo.image || '',
				path: '/pages/points_mall/integral_goods_details?id=' + that.id + '&spid=' + that.uid,
			}
		},
		onShareTimeline: function() {
			let that = this;
			that.$set(that, 'actionSheetHidden', !that.actionSheetHidden);
			return {
				title: that.storeInfo.store_name || '',
				query: {
					id: that.id,
					spid: that.uid
				},
				imageUrl: that.storeInfo.image || ''
			}
		},
		// #endif
		onLoad(options) {
			let that = this
			let statusBarHeight = ''
			var pages = getCurrentPages();
			that.returnShow = pages.length === 1 ? false : true;
			//设置商品列表高度
			uni.getSystemInfo({
				success: function(res) {
					that.height = res.windowHeight
					statusBarHeight = res.statusBarHeight
					//res.windowHeight:获取整个窗口高度为px，*2为rpx；98为头部占据的高度；
				},
			});
			this.isLogin && silenceBindingSpread();
			// #ifndef APP-PLUS
			this.navH = app.globalData.navHeight
			// #endif
			// #ifdef APP-PLUS
			this.navH = 90
			// #endif
			// #ifdef MP
			let menuButtonInfo = uni.getMenuButtonBoundingClientRect()
			this.meunHeight = menuButtonInfo.height
			this.backH = (that.navH / 2) + (this.meunHeight / 2)

			//扫码携带参数处理
			if (options.scene) {
				let value = this.$util.getUrlParams(decodeURIComponent(options.scene));
				if (value.id) {
					this.id = value.id;
				} else {
					return this.$util.Tips({
						title: '缺少参数无法查看商品'
					}, {
						tab: 3,
						url: 1
					});
				}
				//记录推广人uid
				if (value.pid) app.globalData.spid = value.pid;
			}
			// #endif

			if (options.id) {
				this.id = options.id
				this.status = options.status
			}
			this.getIntegralProductDetail();
			
		},
		onShow(){
			uni.removeStorageSync('form_type_cart');
		},
		methods: {
			//点击sku图片打开轮播图
			showImg(index){
				this.$refs.cusPreviewImg.open(this.selectSku.suk)
			},
			// app分享
			// #ifdef APP-PLUS
			appShare(scene) {
				let that = this
				let routes = getCurrentPages(); // 获取当前打开过的页面路由数组
				let curRoute = routes[routes.length - 1].$page.fullPath // 获取当前页面路由，也就是最后一个打开的页面路由
				uni.share({
					provider: "weixin",
					scene: scene,
					type: 0,
					href: `${HTTP_REQUEST_URL}${curRoute}`,
					title: that.storeInfo.store_name,
					imageUrl: that.storeInfo.image,
					success: function(res) {
						uni.showToast({
							title: '分享成功',
							icon: 'success'
						})
						that.posters = false;
					},
					fail: function(err) {
						uni.showToast({
							title: '分享失败',
							icon: 'none',
							duration: 2000
						})
						that.posters = false;
					}
				});
			},
			// #endif
			// 后退
			returns: function() {
				uni.navigateBack()
			},
			// 首页
			goHome() {
				uni.switchTab({
					url: '/pages/index/index'
				});
			},
			/**
			 * 购物车手动填写
			 * 
			 */
			iptCartNum: function(e) {
				this.$set(this.attribute.productSelect, 'cart_num', num);
				this.$set(this, "cart_num", num);
			},
			// 后退
			returns: function() {
				uni.navigateBack()
			},
			getIntegralProductDetail: function() {
				let that = this;
				getIntegralProductDetail(that.id).then(res => {
					this.dataShow = 1;
					let title = res.data.store_name;
					this.storeInfo = res.data;
					this.imgUrls = res.data.slider_image;
					this.limitNum = res.data.once_max_count;
					this.storeInfo.description = this.storeInfo.content.content.replace(/<img/gi,
						'<img style="max-width:100%;height:auto;float:left;display:block" ');
					this.attribute.productAttr = res.data.attr;
					this.productValue = res.data.sku;
					for(let key in res.data.productValue){
						let obj = res.data.productValue[key];
						that.skuArr.push(obj)
					}
					this.$set(this, "selectSku", that.skuArr[0]);
					this.reply = res.data.reply ? [res.data.reply] : [];
					uni.setNavigationBarTitle({
						title: title.substring(0, 7) + '...'
					});
					// #ifdef H5
					this.PromotionCode = res.data.code_base
					that.storeImage = that.storeInfo.image
					// #endif
					that.DefaultSelect();
					app.globalData.openPages = '/pages/activity/goods_seckill_details/index?id=' + that.id +
						'&scene=' + that.storeInfo.uid;
					// wxParse.wxParse('description', 'html', that.data.storeInfo.description || '', that, 0);
					// wxh.time(that.data.time, that);
				}).catch(err => {
					that.$util.Tips({
						title: err
					}, {
						tab: 3
					})
				});
			},
			setShare: function() {
				this.$wechat.isWeixin() &&
					this.$wechat.wechatEvevt([
						"updateAppMessageShareData",
						"updateTimelineShareData",
						"onMenuShareAppMessage",
						"onMenuShareTimeline"
					], {
						desc: this.storeInfo.info,
						title: this.storeInfo.title,
						link: location.href,
						imgUrl: this.storeInfo.image
					}).then(res => {
					}).catch(err => {
						console.log(err);
					});
			},
			/**
			 * 默认选中属性
			 * 
			 */
			DefaultSelect: function() {
				let self = this
				let productAttr = self.attribute.productAttr;
				let value = [];
				for (var key in self.productValue) {
					if (self.productValue[key].stock > 0) {
						value = self.attribute.productAttr.length ? key.split(",") : [];
						break;
					}
				}
				for (let i = 0; i < productAttr.length; i++) {
					self.$set(productAttr[i], "index", value[i]);
				}
				//sort();排序函数:数字-英文-汉字；
				let productSelect = self.productValue[value.join(",")];
				if ((productSelect && productAttr.length) || (productSelect && !productAttr.length)) {
					self.$set(self.attribute.productSelect, "image", productSelect.image);
					self.$set(self.attribute.productSelect, "price", productSelect.price);
					self.$set(self.attribute.productSelect, "ot_price", productSelect.ot_price || 0);
					self.$set(self.attribute.productSelect, "stock", productSelect.stock);
					self.$set(self.attribute.productSelect, "unique", productSelect.unique);
					self.$set(self.attribute.productSelect, "cart_num", 1);
					self.$set(self, "attrValue", value.join(","));
					self.attrValue = value.join(",")
				} else if (!productSelect && productAttr.length) {
					self.$set(self.attribute.productSelect, "image", self.storeInfo.image);
					self.$set(self.attribute.productSelect, "price", self.storeInfo.price);
					self.$set(self.attribute.productSelect, "ot_price", self.storeInfo.ot_price || 0);
					self.$set(self.attribute.productSelect, "stock", 0);
					self.$set(self.attribute.productSelect, "unique", "");
					self.$set(self.attribute.productSelect, "cart_num", 0);
					self.$set(self, "attrValue", "");
					self.$set(self, "attrTxt", "请选择");
				} else if (!productSelect && !productAttr.length) {
					self.$set(self.attribute.productSelect, "image", self.storeInfo.image);
					self.$set(self.attribute.productSelect, "price", self.storeInfo.price);
					self.$set(self.attribute.productSelect, "ot_price", self.storeInfo.ot_price || 0);
					self.$set(self.attribute.productSelect, "stock", self.storeInfo.stock);
					self.$set(
						self.attribute.productSelect,
						"unique",
						self.storeInfo.unique || ""
					);
					self.$set(self.attribute.productSelect, "cart_num", 1);
					self.$set(self, "attrValue", "");
					self.$set(self, "attrTxt", "请选择");
				}
				self.$set(self.attribute.productSelect, "store_name", self.storeInfo.store_name);
			},
			selecAttr: function() {
				this.attribute.cartAttr = true
			},
			onMyEvent: function() {
				this.$set(this.attribute, 'cartAttr', false);
				this.$set(this, 'isOpen', false);
			},
			attrVal(val) {
				this.attribute.productAttr[val.indexw].index = this.attribute.productAttr[val.indexw].attr_values[val
					.indexn];
			},
			/**
			 * 属性变动赋值
			 * 
			 */
			ChangeAttr: function(res) {
				this.$set(this, 'cart_num', 1);
				let productSelect = this.productValue[res];
				if (productSelect) {
					this.$set(this.attribute.productSelect, "image", productSelect.image);
					this.$set(this.attribute.productSelect, "price", productSelect.price);
					this.$set(this.attribute.productSelect, "ot_price", productSelect.ot_price);
					this.$set(this.attribute.productSelect, "stock", productSelect.stock);
					this.$set(this.attribute.productSelect, "unique", productSelect.unique);
					this.$set(this.attribute.productSelect, "cart_num", 1);
					this.$set(this, "attrValue", res);
					this.attrTxt = "已选择"
				} else {
					this.$set(this.attribute.productSelect, "image", this.storeInfo.image);
					this.$set(this.attribute.productSelect, "price", this.storeInfo.price);
					this.$set(this.attribute.productSelect, "ot_price", this.storeInfo.ot_price);
					this.$set(this.attribute.productSelect, "stock", 0);
					this.$set(this.attribute.productSelect, "unique", "");
					this.$set(this.attribute.productSelect, "cart_num", 0);
					this.$set(this, "attrValue", "");
					this.attrTxt = "已选择"
				}
			},
			scroll: function(e) {
				var that = this,
				scrollY = e.detail.scrollTop;
				var opacity = scrollY / 200;
				opacity = opacity > 1 ? 1 : opacity;
				that.opacity = opacity
				that.scrollY = scrollY
				if (that.lock) {
					that.lock = false
					return;
				}
				for (var i = 0; i < that.topArr.length; i++) {
					if (scrollY < that.topArr[i] - (app.globalData.navHeight / 2) + that.heightArr[i]) {
						that.navActive = i
						break
					}
				}
			},
			tap: function(item, index) {
				var id = item.id;
				var index = index;
				var that = this;
				this.toView = id;
				this.navActive = index;
				this.lock = true;
				this.scrollTop = index > 0 ? that.topArr[index] - (app.globalData.navHeight / 2) : that.topArr[index]
			},
			/*
			 *  下订单
			 */
			goCat: function() {
				let taht = this;
				if(this.isLogin){
					var that = this;
					var productSelect = this.productValue[this.attrValue];
					//打开属性
					if (this.isOpen)
						this.attribute.cartAttr = true
					else
						this.attribute.cartAttr = !this.attribute.cartAttr
					//只有关闭属性弹窗时进行加入购物车
					if (this.attribute.cartAttr === true && this.isOpen == false) return this.isOpen = true
					//如果有属性,没有选择,提示用户选择
					if (this.attribute.productAttr.length && productSelect === undefined && this.isOpen == true) return app
						.$util.Tips({
							title: '请选择属性'
						});
					if (this.cart_num <= 0) {
						return app.$util.Tips({
							title: '请选择数量'
						});
					}
					this.isOpen = false
					let q = {
						is_new: 1,
						product_id: that.id,
						cart_num: that.attribute.productSelect.cart_num,
						product_attr_unique: that.attribute.productSelect !== undefined ? that.attribute.productSelect.unique : "",
						product_type: 20,
					};
					postCartAdd(q)
						.then(function(res) {
							that.isOpen = that.attribute.cartAttr = false;
							uni.navigateTo({
								url: `/pages/points_mall/integral_order?cartId=${res.data.cart_id}`
							});
						})
						.catch(res => {
							return that.$util.Tips({
								title: res
							});
						});
				}else{
					toLogin()
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
.product-con .conter img {
	width: 750rpx!important;
	height: unset!important
}
.product-con .wrapper {
	background-color: #fff;
	margin-bottom: 20rpx;
	padding-bottom: 20rpx;
}
.product-con .nav {
	background-image: url('data:image/png;base64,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');
	background-color: var(--view-theme);
	background-repeat: no-repeat;
	background-size: 100% 100%;
	width: 100%;
	height: 100rpx;
	padding: 0 30rpx;
	box-sizing: border-box;
}
.product-con .nav .money {
	font-size: 28rpx;
	color: #fff;
}
.product-con .nav .money .num {
	font-size: 48rpx;
}
.product-con .nav .money .y-money {
	font-size: 26rpx;
	margin-left: 10rpx;
	text-decoration: line-through;
}
.product-con .wrapper .share {
	margin: 0 30rpx;
	padding-top: 25rpx
}
.product-con .wrapper .share .money {
	font-size: 28rpx;
	font-weight: 700
}
.product-con .wrapper .share .money .num {
	font-size: 48rpx
}
.product-con .wrapper .share .money image {
	width: 65rpx;
	height: 28rpx;
	margin-left: 7rpx;
	position: relative;
	top: 5rpx;
}
.product-con .wrapper .share .money .vip-money{
	color: #282828;
	margin-left: 13rpx
}

.product-con .wrapper .share .money .vip-image,.atmosphere .vip-image{
	width: 70rpx;
	height: 30rpx;
	margin-left: 6rpx;
	position: relative;
	top: 4rpx;
}
.product-con .wrapper .share .fenxiang_btn{
	text-align: center;
	color: #282828;
	font-size: 18rpx;
	display: flex;
	&.btn_one{
		display: block;
	}
	>view{
		&:first-child{
			margin-right: 43rpx;
		}
	}
}
.product-con .wrapper .share .iconfont {
	color: #282828;
	font-size: 30rpx;
	display: inline-block;
	margin-bottom: 10rpx
}
.product-con .wrapper .introduce {
	font-size: 32rpx;
	font-weight: 700;
}
.product-con .wrapper .introduce {
	align-items: center;
	position: relative;
	margin-bottom: 30rpx;
}
.product-con .wrapper .introduce .fenxiang_btn {
	text-align: center;
	font-size: 18rpx;
	color: #282828;
	font-weight: normal;
	display: flex;
	&.btn_one{
		display: block;
	}
	>view{
		&:first-child{
			margin-right: 43rpx;
		}
	}
}
.product-con .wrapper .introduce .infor {
	width: 570rpx;
}
.product-con .wrapper .introduce .iconfont {
	font-size: 30rpx;
	display: inline-block;
	margin-bottom: 10rpx;
}
.product-con .wrapper .label {
	margin: 0 30rpx;
	font-size: 24rpx;
	color: #82848f;
	margin-top: 22rpx
}
.product-con .wrapper .label .rank_list {
	width: 100%;
	background: #F1F1F1;
	border-radius: 10rpx;
	height: 56rpx;
	line-height: 56rpx;
	padding: 0 10rpx;
	justify-content: space-between;
	font-size: 22rpx;
	color: #282828;
}
.product-con .wrapper .rank_list .rank_title {
	width: 108rpx;
	height: 36rpx;
	background-image: url('data:image/png;base64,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');
	background-repeat: no-repeat;
	background-size: 100% 100%;
	margin-right: 10rpx;
}
.product-con .wrapper .rank_list .iconfont {
	width: 24rpx;
	height: 24rpx;
	border-radius: 24rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 12rpx;
	color: #fff;
	transform: rotateZ(90deg);
	background: #666666;
}
.product-con .wrapper .coupon {
	padding: 0 30rpx;
	border-top: 1px solid #f5f5f5;
	margin-top: 25rpx;
	height: 80rpx;
	font-size: 26rpx;
	color: #82848f
}
.product-con .wrapper .coupon .hide {
	width: 650rpx;
	height: 80rpx;
	line-height: 80rpx
}
.product-con .wrapper .coupon .activity {
	height: 40rpx;
	padding: 0 20rpx;
	border: 1px solid #f2857b;
	color: #e93323;
	font-size: 24rpx;
	line-height: 40rpx;
	position: relative;
	margin: 19rpx 0 19rpx 15rpx
}
.product-con .wrapper .coupon .activity:before {
	content: ' ';
	position: absolute;
	width: 7rpx;
	height: 10rpx;
	border-radius: 0 7rpx 7rpx 0;
	background-color: #fff;
	bottom: 50%;
	left: -3rpx;
	margin-bottom: -6rpx;
	border-left-color: #fff
}
.product-con .wrapper .coupon .activity:after {
	content: ' ';
	position: absolute;
	width: 7rpx;
	height: 10rpx;
	border-radius: 7rpx 0 0 7rpx;
	background-color: #fff;
	right: -3rpx;
	bottom: 50%;
	margin-bottom: -6rpx;
	border-right-color: #fff
}
.product-con .wrapper .coupon .iconfont {
	color: #7a7a7a;
	font-size: 28rpx
}
.product-con .attribute {
	background-color: #fff;
	padding: 0 30rpx;
	font-size: 26rpx;
	color: #82848f;
	height: 80rpx;
	position: relative;
	border-bottom: 2rpx solid #f5f5f5;
}
.product-con .attribute:last-child{
	border-bottom: none;
}
.product-con .attribute .atterTxt {
	font-size: 28rpx;
	color: #282828;
	overflow: hidden;
	white-space: nowrap;
	text-overflow:ellipsis;
	display: inline-block;
	width: 400rpx;
}
.product-con .attribute .iconfont {
	font-size: 28rpx;
	color: #7a7a7a;
	position: absolute;
	right: 30rpx;
}
.product-con .userEvaluation {
	margin-top: 20rpx;
	background-color: #fff;
}
.product-con .userEvaluation .title,.product-con .combo .title{
	height: 86rpx;
	border-bottom: 1rpx solid #eee;
	font-size: 28rpx;
	color: #282828;
	margin-left: 30rpx;
	padding-right: 30rpx;
}
.product-con .userPlant .title{
	height: 86rpx;
	font-size: 28rpx;
	color: #282828;
	margin-left: 30rpx;
	padding-right: 30rpx;
}
.product-con .userEvaluation .title .praise,
.product-con .userPlant .title .praise,
.product-con .combo .title .praise{
	font-size: 28rpx;
	color: grey
}
.product-con .userEvaluation .title .praise .iconfont,
.product-con .userPlant .title .praise .iconfont,
.product-con .combo .title .praise .iconfont{
	color: #7a7a7a;
	font-size: 28rpx;
	vertical-align: 1rpx;
	margin-left: 8rpx
}
.product-con .userPlant {
	background-color: #fff;
	border-top: 1rpx solid #EEEEEE;
}
.product-con .combo{
	margin-top: 20rpx;
	background: #fff;
}
.product-con .userPlant .imgList {
	padding: 0 30rpx;
}

.product-con .combo .img-box {
	margin: 30rpx 0 30rpx 0;
	display: flex;
}
.product-con .combo .img-box .img-item,.product-con .combo .combo_item{
	display: flex;
	align-items: center;
}
.product-con .combo .combo_item{
	padding-left: 30rpx;
	position: relative;	
}
.product-con .combo .combo_item::after{
	content: "";
	width: 1rpx;
	height: 106rpx;
	background: #E8E8E8;
	position: absolute;
	top: 5rpx;
	right: 0;
}
.product-con .combo .combo_item:last-child::after{
	display: none;
}
.product-con .combo .icon-jiahao2{
	color: #666666;
	margin: 0 18rpx;
	font-size: 30rpx;
}
.product-con .combo .list_total{
	padding: 0 30rpx;
}
.product-con .combo .list_total .list_num{
	color: #282828;
	font-size: 22rpx;
}
.product-con .combo .list_total .list_price{
	font-size: 26rpx;
	margin-top: 10rpx;
	font-weight: bold;
}
.product-con .combo .img-box .img-item uni-image,
.product-con .combo .img-box .img-item image{
	width: 116rpx;
	height: 116rpx;
	border-radius: 6rpx;
}
.product-con .userPlant .imgList .pictrue {
	width: 220rpx;
	height: 220rpx;
	margin: 0 15rpx 15rpx 0;
	position: relative;
	border-radius: 16rpx;
	position: relative;
}

.product-con .userPlant .imgList .pictrue:last-child {
	margin-right: 0;
}
.product-con .userPlant .imgList .pictrue .image {
	width: 100%;
	height: 100%;
	border-radius: 16rpx;
}
.product-con .userPlant .imgList .video_img{
	width: 40rpx;
	height: 40rpx;
	position: absolute;
	top: 10rpx;
	right: 10rpx;
	z-index: 10;
}
.product-con .product-intro {
	position: relative;
	margin-top: 20rpx;
	width: 100%;
	overflow: hidden;
}
.product-con .product-intro .title {
	font-size: 30rpx;
	color: #282828;
	height: 86rpx;
	width: 100%;
	background-color: #fff;
	text-align: center;
	line-height: 86rpx
}
.product-con .product-intro .conter {
	width: 100%
}
.product-con .product-intro .conter image {
	width: 100%!important;
	display: block!important
}
.product-con .price-info {
	background: #fff;
	padding: 60rpx 30rpx 20rpx;
}
.product-con .price-info .price-title {
	color: #666;
	font-size: 28rpx;
	margin-bottom: 20rpx;
}
	.product-con{
		position: relative;
	}
	.product-con .attribute{
		padding: 22rpx;
	}
	.p_center{
		text-align: center;
	}
	.generate-posters {
		width: 100%;
		height: 170rpx;
		background-color: #fff;
		position: fixed;
		left: 0;
		bottom: 0;
		z-index: 300;
		transform: translate3d(0, 100%, 0);
		transition: all 0.3s cubic-bezier(0.25, 0.5, 0.5, 0.9);
		border-top: 1rpx solid #eee;
	}
	.generate-posters.on {
		transform: translate3d(0, 0, 0);
	}
	.generate-posters .item {
		flex: 1;
		text-align: center;
		font-size: 30rpx;
	}
	.generate-posters .item .iconfont {
		font-size: 80rpx;
		color: #5eae72;
	}
	.generate-posters .item .iconfont.icon-haibao {
		color: #5391f1;
	}
	.navbar .header {
		height: 96rpx;
		font-size: 30rpx;
		color: #050505;
		background-color: #fff;
		/* #ifdef MP */
		padding-right: 95rpx;
		/* #endif */
	}
	.icon-xiangzuo {
		/* #ifdef H5 */
		top: 30rpx !important;
		/* #endif */
	}
	.navbar .header .item {
		position: relative;
		margin: 0 25rpx;
	}
	.navbar .header .item.on:before {
		position: absolute;
		width: 60rpx;
		height: 5rpx;
		background-repeat: no-repeat;
		content: "";
		background-image: linear-gradient(to right, #ff3366 0%, #ff6533 100%);
		bottom: -10rpx;
		left: 50%;
		margin-left: -28rpx;
	}
	.navbar {
		position: fixed;
		background-color: #fff;
		top: 0;
		left: 0;
		z-index: 99;
		width: 100%;
	}
	.navbar .navbarH {
		position: relative;
	}
	.navbar .navbarH .navbarCon {
		position: absolute;
		bottom: 0;
		height: 100rpx;
		width: 100%;
	}
	.product-con .nav {
		height: 100rpx;
		padding: 0 22rpx;
		box-sizing: border-box;
		background-color: #fff;
		margin-top: 22rpx;
	}
	.product-con .nav .money {
		font-size: 28rpx;
		color: var(--view-theme);	
		display: flex;
		align-items: baseline;
		image {
			width: 26rpx;
			height: 26rpx;
		}
	}
	.product-con .nav .money .price-count {
		font-weight: normal;
		font-size: 22rpx;
		.num{
			font-weight: bold;
			margin-right: 8rpx;
		}
	}
	.product-con .nav .money .num {
		font-size: 34rpx;
		padding-left: 16rpx;
	}
	.product-con .nav .money .y-money {
		font-size: 26rpx;
		margin-left: 10rpx;
		text-decoration: line-through;
	}
	.product-con .nav .timeItem {
		font-size: 20rpx;
		color: #fff;
		text-align: center;
	}
	.product-con .nav .timeItem .timeCon {
		margin-top: 10rpx;
	}
	.product-con .nav .timeItem .timeCon .num {
		padding: 0 7rpx;
		font-size: 22rpx;
		color: #ff3d3d;
		background-color: #fff;
		border-radius: 2rpx;
	}
	.product-con .nav .timeState {
		font-size: 28RPX;
		color: #FFF;
	}
	.product-con .nav .iconfont {
		color: #fff;
		font-size: 30rpx;
		margin-left: 20rpx;
	}
	.product-con .wrapper {
		padding: 4rpx 22rpx 22rpx;
		box-sizing: border-box;
		background-color: #fff;	
	}
	.product-con .wrapper .introduce {
		margin: 0;
	}
	.product-con .wrapper .introduce .iconfont {
		font-size: 37rpx;
		color: #515151;
	}
	.product-con .wrapper .label {
		display: flex;
		justify-content: space-between;
		margin: 18rpx 0 0 0;
		font-size: 24rpx;
		color: #82848f;
	}
	.product-con .footer {
		padding: 0 30rpx 0 44rpx;
		position: fixed;
		bottom: 0;
		width: 100%;
		box-sizing: border-box;
		background-color: #fff;
		z-index: 277;
		border-top: 1px solid #f0f0f0;
		display: flex;
		align-items: center;
		flex-wrap: nowrap;
		height: calc(100rpx+ constant(safe-area-inset-bottom)); ///兼容 IOS<11.2/
		height: calc(100rpx + env(safe-area-inset-bottom)); ///兼容 IOS>11.2/
		padding-bottom: constant(safe-area-inset-bottom); ///兼容 IOS<11.2/
		padding-bottom: env(safe-area-inset-bottom); ///兼容 IOS>11.2/
	}
	.product-con .footer .item {
		width: 120rpx;
		font-size: 18rpx;
		color: #666;
		tex-align: center;
		margin-right: 30rpx;
	}
	.product-con .footer .item .iconfont {
		text-align: center;
		font-size: 32rpx;
	}
	.product-con .footer .item .iconfont.icon-shoucang1 {
		color: #f00;
	}
	.product-con .footer .item .iconfont.icon-gouwuche1 {
		font-size: 40rpx;
		position: relative;
	}
	.product-con .footer .item .iconfont.icon-gouwuche1 .num {
		color: #fff;
		position: absolute;
		font-size: 18rpx;
		padding: 2rpx 8rpx 3rpx;
		border-radius: 200rpx;
		top: -10rpx;
		right: -10rpx;
	}
	.product-con .footer .bnt {
		width: 100%;
		height: 76rpx;
	}
	.product-con .footer .bnt .bnts {
		width: 100%;
		text-align: center;
		line-height: 76rpx;
		color: #fff;
		font-size: 28rpx;
	}
	.product-con .footer .bnt .joinCart {
		border-radius: 50rpx 0 0 50rpx;
		background-image: linear-gradient(to right, #fea10f 0%, #fa8013 100%);
	}
	.product-con .footer .bnt .buy {
		border-radius: 50rpx;
		background-image: linear-gradient(90deg, var(--view-bntColor21) 0%, var(--view-bntColor22) 100%);
	}
	.product-con .footer .bnt .no-goods {
		border-radius: 50rpx;
		background-color: #CCCCCC;
	}
	.product-con .conter {
		display: block;
		padding-bottom: 100rpx;
	}
	.product-con .conter img {
		display: block;
	}
	.bg-color-hui {
		background: #bbbbbb !important;
	}
	.canvas {
		width: 750px;
		height: 1190px;
	}
	.poster-pop {
		width: 450rpx;
		height: 714rpx;
		position: fixed;
		left: 50%;
		transform: translateX(-50%);
		z-index: 300;
		top:50%;
		margin-top: -559rpx;
	}
	.poster-pop image {
		width: 100%;
		height: 100%;
		display: block;
	}
	.poster-pop .close {
		width: 46rpx;
		height: 75rpx;
		position: fixed;
		right: 0;
		top: -73rpx;
		display: block;
	}
	.poster-pop .save-poster {
		background-color: #df2d0a;
		font-size: ：22rpx;
		color: #fff;
		text-align: center;
		height: 76rpx;
		line-height: 76rpx;
		width: 100%;
	}
	.poster-pop .keep {
		color: #fff;
		text-align: center;
		font-size: 25rpx;
		margin-top: 10rpx;
	}
	.mask1 {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-color: #000;
		opacity: .5;
		z-index: 288;
	}
	.home-nav {
		/* #ifdef H5 */
		top: 20rpx !important;
		/* #endif */
	}
	.home-nav {
		color: #fff;
		position: fixed;
		font-size: 33rpx;
		width: 56rpx;
		height: 56rpx;
		z-index: 99;
		left: 33rpx;
		background: rgba(190, 190, 190, 0.5);
		border-radius: 50%;
		&.on {
			background: unset;
			color: #333;
		}
	}
	.home-nav .line {
		width: 1rpx;
		height: 24rpx;
		background: rgba(255, 255, 255, 0.25);
	}
	.home-nav .icon-xiangzuo {
		width: auto;
		font-size: 28rpx;
	}
	.share-box {
		z-index: 1000;
		position: fixed;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
	}
	.share-box image {
		width: 100%;
		height: 100%;
	}
	.df {
		display: flex;
		align-items: center;
		flex-wrap: nowrap;
	}
	.head-wrapper {
		z-index: 999;
		display: flex;
		align-items: center;
		position: fixed;
		left: 30rpx;
		top: 0;
		/* #ifdef MP */
		height: 43px;
		/* #endif */
		/* #ifdef H5 */
		height: 114rpx;
		/* #endif */
	}
	.head-menu {
		display: flex;
		align-items: center;
		height: 54rpx;
		width: 140rpx;
		background: rgba(0, 0, 0, .25);
		border-radius: 27rpx;
		.iconfont {
			flex: 1;
			text-align: center;
			color: #fff;
			box-sizing: border-box;
			&.icon-xiangzuo {
				border-right: 1px solid #fff;
			}
		}
	}
</style>
