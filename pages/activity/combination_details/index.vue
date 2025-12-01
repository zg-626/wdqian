<template>
	<view :style="viewColor">
		<view class="product-con">
			<view class="head-wrapper" id="home" :style="{ top: homeTop + 'rpx' }">
				<view class="head-menu">
					<view class='iconfont icon-fanhui2' @click="returns"></view>
					<view class="iconfont icon-gengduo5" @click="showNav"></view>
				</view>
			</view>
			<!-- 导航小图标 -->
			<view class="dialog_nav" v-show="currentPage" :style="{ top: navH + 'rpx' }">
				<view class="dialog_nav_item" :class="item.after" v-for="(item,index) in selectNavList" :key="index"
					@click="linkPage(item.url)">
					<text class="iconfont" :class="item.icon"></text>
					<text class="pl-20">{{item.name}}</text>
				</view>
			</view>	
			<view>
				<scroll-view :scroll-top="scrollTop" scroll-y='true' scroll-with-animation="true" :style='"height:"+height+"px;"'
				 @scroll="scroll">
					<view id="past0">
						<!-- #ifdef MP || APP-PLUS -->
						<view :style="'width:100%;' + 'height:'+sysHeight + 'px'"></view>
						<!-- #endif -->
						<productConSwiper class="skeleton-rect" :imgUrls="storeInfo.slider_image" :videoCoverImg="videoCoverImg" :videoline="storeInfo.video_link"></productConSwiper>
						<view v-if="storeInfo.atmosphere_pic" :style="{ backgroundImage: `url(${storeInfo.atmosphere_pic})` }" class="nav acea-row row-between-wrapper">
							<view class='money skeleton-rect'>
								￥<text class='num'>{{combinationInfo.price}}</text><text class="y-money">￥{{storeInfo.price}}</text>
							</view>
						</view>
						<view class='wrapper'>
							<view :class="{ atmosphere: storeInfo.atmosphere_pic }" class='share acea-row row-between row-bottom' style="padding: 0;margin: 0;">
								<view v-if="storeInfo.atmosphere_pic" class='introduce skeleton-rect'>
									<text v-if="(storeInfo.merchant && storeInfo.merchant.type_name)" class="font-bg-red">{{storeInfo.merchant.type_name}}</text>
									<text v-else-if="(storeInfo.merchant && storeInfo.merchant.is_trader)" class="font-bg-red">自营</text>
									{{storeInfo.store_name}}
								</view>
								<view v-else class='money skeleton-rect' style="min-width: 10rpx;">
									<text class="p-color">￥<text class='num'>{{combinationInfo.price}}</text></text>
									<text class="font-gray orig_price">￥<text class='num' style="font-size: 28rpx;">{{storeInfo.price}}</text></text>
								</view>
								<view @click="listenerActionSheet" class="fenxiang_btn btn_one">
									<text class="iconfont icon-fenxiang4"></text><br/>分享
								</view>
							</view>
							<view v-if="!storeInfo.atmosphere_pic" class='introduce skeleton-rect'>
								<text v-if="(storeInfo.merchant && storeInfo.merchant.type_name)" class="font-bg-red">{{storeInfo.merchant.type_name}}</text>
								<text v-else-if="(storeInfo.merchant && storeInfo.merchant.is_trader)" class="font-bg-red">自营</text>
								{{storeInfo.store_name}}
							</view>
							<view class='label acea-row row-between-wrapper'>
								<view class="skeleton-rect">类型:{{combinationInfo.buying_count_num ? combinationInfo.buying_count_num : 0}}人团</view>
								<view class="skeleton-rect">库存:{{combinationInfo.stock ? combinationInfo.stock : 0}}</view>
								<view class="skeleton-rect">已拼:{{combinationInfo.sales ? combinationInfo.sales : 0}}{{storeInfo.unit_name ? storeInfo.unit_name : ''}}</view>
							</view>
						</view>
						<view class="combination_wrapper">
							<view class='notice acea-row row-middle' v-if="itemNew.length">
								<view class='num t-color'>
									<text class='iconfont icon-laba'></text>
									已拼{{combinationInfo.sales ? combinationInfo.sales : 0}}{{storeInfo.unit_name ? storeInfo.unit_name : ''}}<text
									 class='line'>|</text>
								</view>
								<view class='swiper'>
									<swiper :indicator-dots="indicatorDots" :autoplay="autoplay" interval="2500" duration="500" vertical="true"
									 circular="true">
										<block v-for="(item,index) in itemNew" :key='index'>
											<swiper-item>
												<view class='line1'>{{item.nickname ? item.nickname : ''}}拼团成功</view>
											</swiper-item>
										</block>
									</swiper>
								</view>
							</view>
							<view class='assemble' v-if="pink.length" :style="itemNew.length ? '' : 'margin-top: 20rpx;'">
								<view class='item acea-row row-between-wrapper skeleton-rect' v-for='(item,index) in pink' :key='index' v-if="index < AllIndex && pink.length>0">
									<view class='pictxt acea-row row-between-wrapper'>
										<view class='pictrue'>
											<image :src='item.initiator.avatar ? item.initiator.avatar : "/static/images/f.png"'></image>
										</view>
										<view class='text line1'>{{ item.initiator.nickname ? item.initiator.nickname : ""}}</view>
									</view>
									<view class='right acea-row row-middle'>
										<view>
											<view class='lack'>还差<text class='t-color'>{{item.buying_count_num - item.yet_buying_num}}</text>人成团</view>
											<view class='time'>
												剩余
												<count-down :justifyLeft="justifyLeft" :is-day="false" :tip-text="' '" :day-text="' '" :hour-text="':'"
												 :minute-text="':'" :second-text="' '" :datatime="item.end_time"></count-down>
											</view>
										</view>
										<navigator hover-class='none' :url="'/pages/activity/combination_status/index?id='+item.group_buying_id" class='spellBnt'>
											去拼单
											<text class='iconfont icon-jiantou'></text>
										</navigator>
									</view>
								</view>
								<template v-if="pink.length">
									<view class='more' @tap='showAll' v-if="pink.length > AllIndex">查看更多<text class='iconfont icon-xiangxia'></text></view>
									<view class='more' @tap='hideAll' v-else-if="pink.length === AllIndex && pink.length !== AllIndexDefault">收起<text
										 class='iconfont icon-xiangshang'></text></view>
								</template>
							</view>
							<view class='playWay skeleton-rect'>
								<view class='title acea-row row-between-wrapper'>
									<view>拼团玩法</view>
								</view>
								<view class='way acea-row row-middle'>
									<view class='item'>
										<text class='num'>①</text>
										<text class="way_text">开团/参团</text>
									</view>
									<view class='iconfont icon-arrow'></view>
									<view class='item'>
										<text class='num'>②</text>
										<text class="way_text">邀请好友</text>
									</view>
									<view class='iconfont icon-arrow'></view>
									<view class='item'>
										<view>
											<text class='num'>③</text>
											<text class="way_text">满员发货</text>
										</view>
										<view class='tip'>不满自动退款</view>
									</view>
								</view>
							</view>
						</view>
						<view class='attribute acea-row row-between-wrapper skeleton-rect' @click="selecAttr">
							<view class='acea-row row-between-wrapper'>
								<text class="atterName">{{attrTxt}}：</text>
								<text class='atterTxt'>{{attrValue}}</text>
							</view>
							<view class='iconfont icon-jiantou'></view>
						</view>
						<!--运费-->
						<view v-if="shipping || shippingValue" class='attribute acea-row row-between-wrapper' @click="showShip">
							<view class="acea-row row-between-wrapper">运费：
								<text class='atterTxt'>{{shippingValue}}</text>
							</view>
							<view class='iconfont icon-jiantou'></view>
						</view>
						<!--保障-->
						<view v-if="guarantee.length" class='attribute acea-row row-between-wrapper' @click="showGuaranee">
							<view class="acea-row row-between-wrapper">保障：
								<view class="guaranteeAttr">
									<text class='atterTxt1' :class="item.guarantee_name ? 'hasAttr' : ''" v-for="(item,index) in guarantee">
										{{item.guarantee_name ? item.guarantee_name : ''}}
									</text>
								</view>
							</view>
							<view class='iconfont icon-jiantou'></view>
						</view>
						<!--商品参数-->
						<view v-if="specsInfo.params && specsInfo.params.length>0" class="attribute acea-row row-between-wrapper" @click="seeSpecs">
						  <view class="acea-row row-middle">
						    参数：
						    <view class="list line1">
						      <text class="item params" v-for="(item,index) in specsInfo.params" :key="index"
						        v-if="index<2">{{item.name}}</text>
						      <text>...</text>
						    </view>
						  </view>
						  <view class="iconfont icon-jiantou"></view>
						</view>
					</view>
					<view class='userEvaluation' id="past1" v-if="replyCount && replyCount>0">
						<view class='title acea-row row-between-wrapper'>
							<view>用户评价({{replyCount}})</view>
							<navigator class='praise' hover-class='none' :url='"/pages/users/goods_comment_list/index?product_id="+storeInfo.product_id'>
								<text class='t-color'>{{replyChance}}</text>好评率
								<text class='iconfont icon-jiantou'></text>
							</navigator>
						</view>
						<block v-if="replyCount">
							<userEvaluation :reply="reply"></userEvaluation>
						</block>
					</view>
					<!-- 种草秀 -->
					<view class='userPlant' v-if="storeInfo.community && storeInfo.community.length>0">
						<view class='title acea-row row-between-wrapper'>
							<view>种草秀 </view>
							<navigator class='praise' hover-class='none' :url="'/pages/plantGrass/plant_show/index?spu_id='+storeInfo.spu_id">
								查看全部
								<text class='iconfont icon-jiantou'></text>
							</navigator>
						</view>
						<view class="imgList acea-row">
							<navigator class="pictrue" v-for="(item, index) in storeInfo.community" :key="index" v-if="index<=2"
							 hover-class='none' :url="'/pages/plantGrass/plant_detail/index?id='+item.community_id">
								<image :src="item.image[0]" class="image"></image>
							</navigator>
						</view>
					</view>
					<!-- 商铺信息 -->
					<view v-if="hide_mer_status == 0 && storeInfo.merchant" class="store-wrapper">
						<view class="store-hd skeleton-rect">
							<view class="store-info">
								<view class="logo">
									<image :src="storeInfo.merchant.mer_avatar" mode=""></image>
								</view>
								<navigator :url="'/pages/store/home/index?id='+storeInfo.mer_id" hover-class="none" class="info">
									<view class="name">{{storeInfo.merchant.mer_name}}
									<text v-if="(storeInfo.merchant && storeInfo.merchant.type_name)" class="font-bg-red ml8">{{storeInfo.merchant.type_name}}</text>
									<text v-else-if="(storeInfo.merchant && storeInfo.merchant.is_trader)" class="font-bg-red ml8">自营</text>
									</view>
									<view class="txt">
									{{storeInfo.merchant.care_count < 10000 ? storeInfo.merchant.care_count : (storeInfo.merchant.care_count/10000).toFixed(2)+'万'}}人关注
									</view>
								</navigator>
								<navigator :url="'/pages/store/home/index?id='+storeInfo.mer_id" class="link" hover-class="none">进店</navigator>
							</view>
							<view class="score-wrapper">
								<view class="item">
									商品描述<text>{{storeInfo.merchant.product_score}}</text>
								</view>
								<view class="item">
									卖家服务<text>{{storeInfo.merchant.service_score}}</text>
								</view>
								<view class="item">
									物流服务<text>{{storeInfo.merchant.postage_score}}</text>
								</view>
							</view>
						</view>
						<view v-if="storeInfo.merchant.recommend && storeInfo.merchant.recommend.length > 0" class="con-box">
							<view class="title">店铺推荐</view>
							<scroll-view scroll-x="true" style="white-space: nowrap; display: flex" show-scrollbar="false">
								<view class="img-box">
									<view class="img-item" v-for="(item,index) in storeInfo.merchant.recommend" :key="index" @click="goProDetail(item)">
										<image :src="item.image" mode=""></image>
										<view class="txt">
											<view class="title line1">{{item.store_name}}</view>
											<view class="price">
												<text>￥</text>{{item.price}}
											</view>
										</view>
									</view>
								</view>
							</scroll-view>
						</view>
					</view>
					<view class='product-intro' id="past3">
						<view class='title'>产品介绍</view>
						<view class='conter' v-if="description">
							<jyf-parser :domain="domain" :html="description.content" ref="article" :tag-style="tagStyle"></jyf-parser>
						</view>
						<!-- 价格说明 -->
						<view v-if="priceRule.content" class="price-info">
							<view class="price-title">价格说明</view>
							<!-- #ifndef APP-PLUS -->
							<jyf-parser :domain='domain' :html="priceRule.content.replace(/<br\/>/ig, '')" ref="article" :tag-style="tagStyle"></jyf-parser>
							<!-- #endif -->
							<!-- #ifdef APP-PLUS -->
							<view class="description" v-html="priceRule.content.replace(/<br\/>/ig, '')"></view>
							<!-- #endif -->
						</view>
					</view>
					<view style='height:120rpx;'></view>
				</scroll-view>
			</view>
			<view class='footer_count'>
				<view class="acea-row row-between-wrapper footer" :class="{'footpl':hide_mer_status==1}">
					<navigator v-if="hide_mer_status !=1" :url="'/pages/store/home/index?id='+storeInfo.mer_id" class='item skeleton-rect'>
						<view class='iconfont icon-dianpu2'></view>
						<view>店铺</view>
					</navigator>
					<block v-if="storeInfo.merchant">
						<view v-if="storeInfo.merchant.services_type== 0" class="item skeleton-rect" @click="goCustomer">
							<view class="iconfont icon-kefu"></view>
							<view>客服</view>
						</view>
						<view v-else class="item skeleton-rect" @click="call">
							<view class="iconfont icon-kefu"></view>
							<view>客服</view>
						</view>
					</block>
					<view @click="setCollect" class='item  skeleton-rect'>
						<view class='iconfont icon-shoucang1' v-if="storeInfo.isRelation"></view>
						<view class='iconfont icon-shoucang' v-else></view>
						<view>收藏</view>
					</view>
					<view class='bnt acea-row'>
						<form @submit="joinCart" report-submit='true'>
							<button class='joinCart bnts skeleton-rect' @tap="openAlone">单独购买</button>
						</form>
						<form @submit="goBuy" report-submit='true' v-if="attr.productSelect ">
							<button v-if="attr.productSelect.stock == 0" class='buy bnts skeleton-rect' form-type="submit" disabled>已售罄</button>
							<button v-else class='buy bnts skeleton-rect' form-type="submit">立即开团</button>
						</form>
					</view>
				</view>
			</view>
			<block v-if="sharePacket.max&&sharePacket.min">
				<shareRedPackets :sharePacket="sharePacket" @listenerActionSheet="listenerActionSheet" @closeChange="closeChange"
				 :showAnimate="showAnimate" @boxStatus="boxStatus"></shareRedPackets>
			</block>
			<!--商品参数-->
			<specs :specsInfo="specsInfo" @myevent="mySpecs"></specs>
			<!-- 组件 -->
			<productWindow :attr="attr" :isShow='1' :iSplus='1' :image="storeInfo.image" @myevent="onMyEvent" @ChangeAttr="ChangeAttr"
			 @ChangeCartNum="ChangeCartNum" @attrVal="attrVal" @iptCartNum="iptCartNum" id='product-window'></productWindow>
			<!-- 分享按钮 -->
			<view class="generate-posters acea-row row-middle" :class="posters ? 'on' : ''">
				<!-- #ifndef MP -->
				<button class="item" :class="weixinStatus ? 'item3' : ''" hover-class='none' v-if="weixinStatus === true" @click="H5ShareBox = true">
					<view class="iconfont icon-weixin3"></view>
					<view class="">发送给朋友</view>
				</button>
				<!-- #endif -->
				<!-- #ifdef MP -->
				<button class="item" :class="weixinStatus ? 'item3' : ''" open-type="share" hover-class='none' @click="goFriend">
					<view class="iconfont icon-weixin3"></view>
					<view class="">发送给朋友</view>
				</button>
				<!-- #endif -->
				<button class="item" :class="weixinStatus ? 'item3' : ''" hover-class='none' @click="goPoster">
					<view class="iconfont icon-haibao"></view>
					<view class="">生成海报</view>
				</button>
				<button class="item" :class="weixinStatus ? 'item3' : ''" hover-class='none' @click="copyPwd">
					<view class="iconfont icon-fuzhikouling1"></view>
					<view>生成口令</view>
				</button>
			</view>
			<view class="mask" v-if="posters" @click="listenerActionClose"></view>
			<view class="mask_transparent" v-if="currentPage" @touchmove="hideNav" @click="hideNav()"></view>
			<!--口令复制结果-->
			<copyPassword :isCopy='isCopy' :copyUrl='copyUrl' @close="closeCopy"></copyPassword>
			<!-- 海报展示 -->
			<view class='poster-pop' v-if="posterImageStatus">
				<image src='../../../static/images/poster-close.png' class='close' @click="posterImageClose"></image>
				<image :src='posterImage'></image>
				<!-- #ifndef H5  -->
				<view class='save-poster' @click="savePosterPath">保存到手机</view>
				<!-- #endif -->
				<!-- #ifdef H5 -->
				<view class="keep">长按图片可以保存到手机</view>
				<!-- #endif -->
			</view>
			<view class='mask' v-if="posterImageStatus"></view>
			<canvas class="canvas" canvas-id='myCanvas' v-if="canvasStatus"></canvas>
			<!-- 发送给朋友图片 -->
			<view class="share-box" v-if="H5ShareBox">
				<image :src="`${domain}/static/images/share-info.png`" @click="H5ShareBox = false"></image>
			</view>
			<guaranteeTemplate ref="guartemplate" :guarantee='guarantee' :shipping='shipping'></guaranteeTemplate>
			<!-- #ifndef H5 -->
			<passwordPopup></passwordPopup>
			<!-- #endif -->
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
	var sysHeight = uni.getSystemInfoSync().statusBarHeight;
	import {
		getProductCode,
		collectAdd,
		collectDel,
		postCartAdd,
		copyPasswordApi, priceRuleApi
	} from '@/api/store.js';
	import { getCombinationDetail } from '@/api/activity.js';
	import { getUserInfo, imgToBase } from '@/api/user.js';
	import { getCartCounts } from '@/api/order.js';
	import { mapGetters } from "vuex";
	import { imageBase64 } from "@/api/public";
	import productConSwiper from '@/components/productConSwiper';
	import productWindow from '@/components/productWindow';
	import specs from '@/components/specs/index.vue';
	import copyPassword from '@/components/copyPassword';
	import userEvaluation from '@/components/userEvaluation';
	import shareRedPackets from '@/components/shareRedPackets';
	import { HTTP_REQUEST_UR } from '@/config/app';
	import home from '@/components/home';
	import { silenceBindingSpread, configMap } from "@/utils";
	import parser from "@/components/jyf-parser/jyf-parser";
	import { HTTP_REQUEST_URL } from '@/config/app';
	import { toLogin } from '@/libs/login.js';
	// #ifndef H5
	import passwordPopup from '@/components/passwordPopup';
	// #endif
	import shareScence from "@/libs/spread";
	let app = getApp();
	import history from "@/mixins/history";
	import countDown from '@/components/countDown/index.vue';
	import guaranteeTemplate from '@/components/freightGuarantee';
	export default {
		components: {
			// #ifndef H5
			passwordPopup,
			// #endif
			productConSwiper,
			productWindow,
			specs,
			userEvaluation,
			shareRedPackets,
			home,
			countDown,
			guaranteeTemplate,
			copyPassword,
			"jyf-parser": parser,
		},
		mixins: [history],
		data() {
			let that = this;
			return {
				isNodes: 0, //控制什么时候开始抓取元素节点,只要数值改变就重新抓取
				sysHeight: sysHeight, //系统导航条高度
				attrTxt: '请选择', //属性页面提示
				attrValue: '', //已选属性
				animated: false, //购物车动画
				id: 0, //商品id
				replyCount: 0, //总评论数量
				reply: [], //评论列表
				storeInfo: {}, //商品详情
				combinationInfo: {}, //预售详情
				productValue: [], //系统属性
				cart_num: 1, //购买数量

				isOpen: false, //是否打开属性组件
				actionSheetHidden: true,
				posterImageStatus: false,
				storeImage: '', //海报产品图
				PromotionCode: '', //二维码图片
				canvasStatus: false, //海报绘图标签
				posterImage: '', //海报路径
				posterbackgd: '/static/images/posterbackgd.png',
				sharePacket: {
					isState: true, //默认不显示
				}, //分销商详细
				circular: false,
				autoplay: true,
				interval: 3000,
				duration: 500,
				clientHeight: "",
				itemNew: [],
				indicatorDots: false,
				systemStore: {}, //门店信息
				replyChance: 0,
				CartCount: 0,
				isDown: true,
				posters: false,
				weixinStatus: false,
				attr: {
					cartAttr: false,
					productAttr: [],
					productSelect: {}
				},
				description: '',
				priceRule: "",
				navActive: 0,
				H5ShareBox: false, //公众号分享图片
				retunTop: true, //顶部返回
				navH: "",
				navList: [],
				opacity: 0,
				scrollY: 0,
				topArr: [],
				toView: '',
				height: 0,
				heightArr: [],
				lock: false,
				scrollTop: 0,
				tagStyle: {
					img: 'width:100%;display:block;'
				},
				// 动画状态
				showAnimate: true,
				domain: HTTP_REQUEST_URL,
				minNum: 0,
				pink_ok_sum: 0,
				pink: [],
				AllIndexDefault: 0,
				AllIndex: 2,
				maxAllIndex: 0,
				currSpid: '',
				codeImg: "",
				justifyLeft: "display: inline;",
				videoCoverImg: "",
				shipping: "",
				guarantee: [],
				guaranteeValue: "",
				shippingValue: "",
				isCopy: false,
				copyUrl: '',
				services_type: "",
				specsInfo: {
				  show: false,
				  params: []
				},
				currentPage: false,
				homeTop: 59,
				selectNavList: [{
						name: '首页',
						icon: 'icon-shouye8',
						url: '/pages/index/index',
						after: 'dialog_after'
					},
					{
						name: '搜索',
						icon: 'icon-sousuo6',
						url: '/pages/columnGoods/goods_search_con/index',
						after: 'dialog_after'
					},
					{
						name: '购物车',
						icon: 'icon-gouwuche7',
						url: '/pages/order_addcart/order_addcart',
						after: 'dialog_after'
					},
					{
						name: '我的收藏',
						icon: 'icon-shoucang3',
						url: '/pages/users/user_goods_collection/index',
						after: 'dialog_after'
					},
					{
						name: '个人中心',
						icon: 'icon-gerenzhongxin1',
						url: '/pages/user/index'
					},
				],
			};
		},
		computed: configMap(['hide_mer_status','share_pic','site_name'],mapGetters(['isLogin','uid','viewColor'])),
		onLoad(options) {
			let that = this
			if (options.spid) {
				app.globalData.spid = options.spid;
				that.currSpid = options.spid
			}
			var pages = getCurrentPages();
			if (pages.length <= 1) {
				that.retunTop = false
			}
			that.navH = app.globalData.navHeight+10;
			// #ifdef APP-PLUS
			that.homeTop = (that.sysHeight + 8)*2;
			// #endif
			// #ifdef H5
			that.homeTop = 10;
			// #endif
			if (options.id) {
				this.id = options.id
			}
			uni.getSystemInfo({
				success: function(res) {
					that.height = res.windowHeight
				},
			});
			//扫码携带参数处理
			// #ifdef MP
			if (options.scene) {
				let value = this.$util.getUrlParams(decodeURIComponent(options.scene));
				if (value.id) options.id = value.id;
				//记录推广人uid
				if (value.spid) {
					app.globalData.spid = value.spid;
					that.currSpid = value.spid
				}
			}
			if (!options.id && !options.scene) {
				return this.$util.Tips({
					title: '缺少参数无法查看商品'
				}, {
					tab: 3,
					url: 1
				});
			} else {
				this.id = options.id
			}
			//记录推广人uid
			if (options.spid) app.globalData.spid = options.spid;
			// #endif
			shareScence(that.currSpid, that.isLogin)
			that.getGoodsDetails();
			if (this.isLogin) {
				this.downloadFilePromotionCode();
				//#ifdef H5
				silenceBindingSpread();
				//#endif
				this.getHistory()
			}
		},
		onReady() {
			this.isNodes++;
			this.$nextTick(function() {
				// #ifdef MP
				const menuButton = uni.getMenuButtonBoundingClientRect();
				const query = uni.createSelectorQuery().in(this);
				query
					.select('#home')
					.boundingClientRect(data => {
						this.homeTop = menuButton.top * 2 + menuButton.height - data.height;
					})
					.exec();
				// #endif
			});
		},
		onShow() {
			
		},
		/**
		 * 用户点击右上角分享
		 */
		// #ifdef MP
		onShareAppMessage: function() {
			let that = this;
			return {
				title: that.storeInfo.store_name || '',
				imageUrl: that.storeInfo.image || '',
				path: '/pages/activity/combination_details/index?id=' + that.id + '&spid=' + that.uid,
			}
		},
		onShareTimeline: function() {
			let that = this;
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
		methods: {
			call: function(isService){
				let that = this;
				if(isService){
					uni.showModal({
						title: '提示',
						content: '暂无在线客服，确定拨打客服电话:'+that.storeInfo.merchant.service_phone+'吗？',
						success: function(res) {
							if (res.confirm) {
								uni.makePhoneCall({
									// 手机号
								    phoneNumber: that.storeInfo.merchant.service_phone,
									// 成功回调
									success: (res) => {},
									// 失败回调
									fail: (res) => {}
								});
							}
						}
					})
				}else{
					return that.$util.Tips({
						title: '暂无可用客服'
					})
				}
			},
			goCustomer(){
				let that = this;
				if (that.isLogin === false) {
					toLogin()
				} else {
					uni.navigateTo({
						url: `/pages/chat/customer_list/chat?mer_id=${that.storeInfo.mer_id}&uid=${that.uid}&productId=${that.storeInfo.product_id}&combinationId=${that.id}`
					});
				}
			},
			showAll: function() {
				this.AllIndexDefault = this.AllIndex;
				this.AllIndex = this.pink.length;
			},
			hideAll: function() {
				this.AllIndex = this.AllIndexDefault;
			},
			seeSpecs() {
			  this.specsInfo.show = true;
			},
			mySpecs() {
			  this.$set(this.specsInfo, 'show', false);
			},
			goProDetail(item) {
				console.log(item, 'goProDetail')
				uni.redirectTo({
					url: '/pages/goods_details/index?id=' + item.product_id
				})
			},
			//下拉导航页面跳转
			linkPage(url) {
				if (['/pages/index/index', '/pages/order_addcart/order_addcart',
						'/pages/user/index', '/pages/plant_grass/index'
					].indexOf(url) > -1) {
					uni.switchTab({
						url
					})
				} else {
					uni.navigateTo({
						url
					})
				}
				this.currentPage = false
			},
			boxStatus(data) {
				this.showAnimate = data
			},
			closeChange: function() {
				this.$set(this.sharePacket, 'isState', true);
			},
			/**查看运费说明*/
			showShip: function() {
				this.$refs.guartemplate.showShippingTel();
			},
			/**查看服务保障*/
			showGuaranee: function() {
				this.$refs.guartemplate.showGuaranteeTel();
			},
			showNav() {
				this.currentPage = !this.currentPage;
			},
			hideNav() {
				this.currentPage = false;
			},
			/*获取价格说明*/
			getPricrRule() {
				priceRuleApi(this.storeInfo.cate_id).then(res => {
					this.priceRule = res.data
				}).catch(err => {});
			},
			/**
			 * 购物车手动填写
			 *
			 */
			iptCartNum: function(e) {
				let num = parseInt(e)
				let stock = this.combinationInfo.self_count ? parseInt(this.combinationInfo.self_count) : 999999999;
				if (num > stock) {
					this.$nextTick(res => {
						this.$set(this.attr.productSelect, 'cart_num', stock);
					})
				} else {
					if (num <= 0) {
						this.$nextTick(res => {
							this.$set(this.attr.productSelect, 'cart_num', stock);
						})
					} else {
						this.$nextTick(res => {
							this.$set(this.attr.productSelect, 'cart_num', num);
						})
					}
				}
			},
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
			tap: function(index) {
				var id = "past" + index;
				var index = index;
				var that = this;
				this.$set(this, 'toView', id);
				this.$set(this, 'navActive', index);
				this.$set(this, 'lock', true);
				this.$set(this, 'scrollTop', index > 0 ? that.topArr[index] - (app.globalData.navHeight / 2) : that.topArr[index]);
			},
			scroll: function(e) {
				var that = this,
				scrollY = e.detail.scrollTop;
				var opacity = scrollY / 200;
				opacity = opacity > 1 ? 1 : opacity;
				that.$set(that, 'showAnimate', false);
				that.$set(that, 'opacity', opacity);
				that.$set(that, 'scrollY', scrollY);
				if (that.lock) {
					that.$set(that, 'lock', false)
					return;
				}
				for (var i = 0; i < that.topArr.length; i++) {
					if (scrollY < that.topArr[i] - (app.globalData.navHeight / 2) + that.heightArr[i]) {
						that.$set(that, 'navActive', i)
						break
					}
				}
			},
			
			/*
			 * 获取用户信息
			 */
			getUserInfo: function() {
				let that = this;
				that.$set(that.sharePacket, 'isState', that.sharePacket.priceName != 0 ? false : true);
				getUserInfo().then(res => {
					// that.$set(that, 'uid', res.data.uid);
				});
			},
			/**
			 * 购物车数量加和数量减
			 *
			 */
			ChangeCartNum: function(changeValue) {
				//changeValue:是否 加|减
				//获取当前变动属性
				let productSelect = this.productValue[this.attrValue];
				//如果没有属性,赋值给商品默认库存
				if (productSelect === undefined && !this.attr.productAttr.length)
					productSelect = this.attr.productSelect;
				//无属性值即库存为0；不存在加减；
				if (productSelect === undefined) return;
				let stock = productSelect.stock || 999999999;
				let num = this.attr.productSelect;
				if (changeValue) {
					num.cart_num++;
					if (num.cart_num > stock) {
						this.$set(this.attr.productSelect, "cart_num", stock);
						this.$set(this, "cart_num", stock);
						uni.showToast({
							title: `购买数量不能超过库存`,
							icon: 'none'
						})
					}
				} else {
					num.cart_num--;
					if (num.cart_num < 1) {
						this.$set(this.attr.productSelect, "cart_num", 1);
						this.$set(this, "cart_num", 1);
					}
				}
			},
			attrVal(val) {
				this.$set(this.attr.productAttr[val.indexw], 'index', this.attr.productAttr[val.indexw].attr_values[val.indexn]);
			},
			/**
			 * 属性变动赋值
			 *
			 */
			ChangeAttr: function(res) {
				let productSelect = this.productValue[res];
				if (productSelect && productSelect.stock > 0) {
					this.$set(this.attr.productSelect, "image", productSelect.image);
					this.$set(this.attr.productSelect, "price", productSelect.price);
					this.$set(this.attr.productSelect, "stock", productSelect.stock);
					this.$set(this.attr.productSelect, "unique", productSelect.unique);
					this.$set(this.attr.productSelect, "cart_num", 1);
					this.$set(this, "attrValue", res);
					this.$set(this, "attrTxt", "已选择");
				} else {
					this.$set(this.attr.productSelect, "image", this.storeInfo.image);
					this.$set(this.attr.productSelect, "price", this.storeInfo.price);
					this.$set(this.attr.productSelect, "stock", 0);
					this.$set(this.attr.productSelect, "unique", "");
					this.$set(this.attr.productSelect, "cart_num", 0);
					this.$set(this, "attrValue", "");
					this.$set(this, "attrTxt", "请选择");
				}
			},
			setClientHeight: function() {
				let that = this;
				let view = uni.createSelectorQuery().in(this).select("#list0");
				view.fields({
					size: true,
				}, data => {
					that.$set(that, 'clientHeight', data.height + 20)
				}).exec();
			},
			/**
			 * 获取产品详情
			 *
			 */
			getGoodsDetails: function() {
				uni.showLoading({
					title: '加载中',
					mask: true
				});
				let that = this;
				getCombinationDetail(that.id).then(res => {
					uni.hideLoading();
					let storeInfo = res.data.product;
					let combinationInfo = res.data;
					if (storeInfo.video_link && storeInfo.slider_image.length > 1) {
						this.videoCoverImg = storeInfo.slider_image[0]
						storeInfo.slider_image.splice(0, 1)
					} else if (storeInfo.video_link && storeInfo.slider_image.length === 1) {
						this.videoCoverImg = storeInfo.slider_image[0]
					}
					that.$set(that, 'combinationInfo', combinationInfo);
					that.$set(that, 'storeInfo', storeInfo);
					that.$set(that, 'description', storeInfo.content);
					that.$set(that, 'reply', res.data.product.topReply ? [res.data.product.topReply] : []);
					that.$set(that, 'replyCount', res.data.product.replayData && res.data.product.replayData.count);
					that.$set(that, 'replyChance', res.data.product.replayData && res.data.product.replayData.rate);
					that.$set(that.attr, 'productAttr', res.data.product.attr);
					that.$set(that, 'productValue', res.data.product.sku);
					that.$set(that.sharePacket, 'priceName', res.data.product.priceName);
					that.$set(that.sharePacket, 'max', res.data.product.max_extension);
					that.$set(that.sharePacket, 'min', res.data.product.min_extension);
					that.$set(that, 'systemStore', res.data.product.system_store);
					that.$set(that, 'PromotionCode', storeInfo.code_base);
					that.$set(that, 'pink', res.data.groupBuying);
					that.$set(that, 'itemNew', res.data.successUser);
					that.$set(that, 'shippingValue', res.data.product.temp ? res.data.product.temp.name : '');
					that.$set(that, 'guaranteeValue', res.data.product.guarantee ? res.data.product.guarantee.template_name : '');
					that.$set(that, 'guarantee', res.data.product.guaranteeTemplate ? res.data.product.guaranteeTemplate : []);
					that.$set(that, 'shipping', res.data.product.temp ? res.data.product.temp.info : '');
					that.$set(that.specsInfo, 'params', res.data.product.params);	
					uni.setNavigationBarTitle({
						title: storeInfo.store_name.substring(0, 7) + "..."
					})
					that.$set(that, 'storeImage', that.storeInfo.image);
					// #ifdef H5
					if (that.isLogin) {
						that.getCartCount();
						that.ShareInfo();
						that.downloadFilePromotionCode();
						
					};
					// #endif
					// #ifdef APP-PLUS || MP
					that.getCartCount();
					// #endif
					setTimeout(function() {
						that.infoScroll();
					}, 500);
					that.DefaultSelect();
					that.getPricrRule(that.storeInfo.cate_id);
					// 找到最小定金金额
					let objs = Object.keys(res.data.product.sku);
					let m = objs.map(key => res.data.product.sku[key]);
					this.minNum = Math.min.apply(Math, m.map(function(o) {
						return o.down_price
					}))
				}).catch(res => {
					uni.hideLoading();
					return that.$util.Tips({
						title: res
					}, {
						tab: 3,
						url: 1
					});
				})
			},
			infoScroll: function() {
				var that = this,
					topArr = [],
					heightArr = [];
				for (var i = 0; i < that.navList.length; i++) { //productList
					//获取元素所在位置
					var query = uni.createSelectorQuery().in(this);
					var idView = "#past" + i;
					query.select(idView).boundingClientRect();
					query.exec(function(res) {
						var top = res[0].top;
						var height = res[0].height;
						topArr.push(top);
						heightArr.push(height);
						that.$set(that, 'topArr', topArr);
						that.$set(that, 'heightArr', heightArr);
					});
				};
			},
			/**
			 * 拨打电话
			 */
			makePhone: function() {
				uni.makePhoneCall({
					phoneNumber: this.systemStore.phone
				})
			},
			/**
			 * 默认选中属性
			 *
			 */
			DefaultSelect: function() {
				let productAttr = this.attr.productAttr;
				let value = [];
				let arr = []
				let unSortArr = []
				for (var key in this.productValue) {
					if (this.productValue[key].stock > 0) {
						value = this.attr.productAttr.length ? key.split(",") : [];
						break;
					}
				}
				for (let i = 0; i < productAttr.length; i++) {
					this.$set(productAttr[i], "index", value[i]);
				}
				//sort();排序函数:数字-英文-汉字；
				let productSelect = this.productValue[value.join(",")];
				if (productSelect && productAttr.length) {
					this.$set(
						this.attr.productSelect,
						"store_name",
						this.storeInfo.store_name
					);
					this.$set(this.attr.productSelect, "image", productSelect.image);
					this.$set(this.attr.productSelect, "price", productSelect.price);
					this.$set(this.attr.productSelect, "stock", productSelect.stock);
					this.$set(this.attr.productSelect, "unique", productSelect.unique);
					this.$set(this, "attrValue", value.join(","));
					this.$set(this, "attrTxt", "已选择");
					if (productSelect.stock == 0) {
						this.$set(this.attr.productSelect, "cart_num", 0);
					} else {
						this.$set(this.attr.productSelect, "cart_num", 1);
					}
				} else if (!productSelect && productAttr.length) {
					this.$set(
						this.attr.productSelect,
						"store_name",
						this.storeInfo.store_name
					);
					this.$set(this.attr.productSelect, "image", this.storeInfo.image);
					this.$set(this.attr.productSelect, "price", this.storeInfo.price);
					this.$set(this.attr.productSelect, "stock", 0);
					this.$set(this.attr.productSelect, "unique", "");
					this.$set(this.attr.productSelect, "cart_num", 0);
					this.$set(this, "attrValue", "");
					this.$set(this, "attrTxt", "请选择");
				} else if (!productSelect && !productAttr.length) {
					this.$set(
						this.attr.productSelect,
						"store_name",
						this.storeInfo.store_name
					);
					this.$set(this.attr.productSelect, "image", this.storeInfo.image);
					this.$set(this.attr.productSelect, "price", this.storeInfo.price);
					this.$set(this.attr.productSelect, "stock", this.storeInfo.stock);
					this.$set(
						this.attr.productSelect,
						"unique",
						this.storeInfo.unique || ""
					);
					this.$set(this.attr.productSelect, "cart_num", 1);
					this.$set(this, "attrValue", "");
					this.$set(this, "attrTxt", "请选择");
				} else if (productSelect && !productAttr.length) {
					this.$set(
						this.attr.productSelect,
						"store_name",
						this.storeInfo.store_name
					);
					this.$set(this.attr.productSelect, "image", productSelect.image);
					this.$set(this.attr.productSelect, "price", productSelect.price);
					this.$set(this.attr.productSelect, "stock", productSelect.stock);
					this.$set(this.attr.productSelect, "unique", productSelect.unique);

					this.$set(this, "attrValue", value.join(","));
					this.$set(this, "attrTxt", "已选择");
					if (productSelect.stock == 0) {
						this.$set(this.attr.productSelect, "cart_num", 0);
					} else {
						this.$set(this.attr.productSelect, "cart_num", 1);
					}
				}
			},
			/*
			 *  单独购买
			 */
			openAlone: function() {
				uni.navigateTo({
					url: `/pages/goods_details/index?id=${this.storeInfo.old_product_id}`
				})
			},
			/**
			 *
			 *
			 * 收藏商品
			 */
			setCollect: function() {
				if (this.isLogin === false) {
					toLogin()
				} else {
					let that = this;
					if (this.storeInfo.isRelation) {
						collectDel({
							type: 4,
							type_id: this.combinationInfo.product_group_id
						}).then(res => {
							that.$util.Tips({
								title: '已取消收藏'
							});
							that.$set(that.storeInfo, 'isRelation', !that.storeInfo.isRelation);
						})
					} else {
						collectAdd({
							type_id: this.combinationInfo.product_group_id,
							type: 4
						}).then(res => {
							that.$util.Tips({
								title: '收藏成功'
							});
							that.$set(that.storeInfo, 'isRelation', !that.storeInfo.isRelation);
						})
					}
				}
			},
			/**
			 * 打开属性插件
			 */
			selecAttr: function() {
				this.$set(this.attr, 'cartAttr', true);
				this.$set(this, 'isOpen', true);
			},
			onMyEvent: function() {
				this.$set(this.attr, 'cartAttr', false);
				this.$set(this, 'isOpen', false);
			},
			/**
			 * 打开属性加入购物车
			 *
			 */
			joinCart: function(e) {
				//是否登录
				if (this.isLogin === false) {
					toLogin()
				} else {
					this.goCat();
				}
			},
			/*
			 * 加入购物车
			 */
			goCat: function(news) {
				let that = this,
					productSelect = that.productValue[this.attrValue];
				//打开属性
				if (that.attrValue) {
					//默认选中了属性，但是没有打开过属性弹窗还是自动打开让用户查看默认选中的属性
					that.attr.cartAttr = !that.isOpen ? true : false;
				} else {
					if (that.isOpen) that.attr.cartAttr = true;
					else that.attr.cartAttr = !that.attr.cartAttr;
				}
				//只有关闭属性弹窗时进行加入购物车
				if (that.attr.cartAttr === true && that.isOpen === false)
					return (that.isOpen = true);
				//如果有属性,没有选择,提示用户选择
				if (
					that.attr.productAttr.length &&
					that.isOpen === true &&
					productSelect.stock == 0
				)
					return that.$util.Tips({
						title: "产品库存不足，请选择其它"
					});
				let q = {
					is_new: 1,
					product_id: that.id,
					cart_num: that.attr.productSelect.cart_num,
					product_attr_unique: that.attr.productSelect !== undefined ? that.attr.productSelect.unique : "",
					product_type: 4,
					spread_id: this.currSpid
				};
				postCartAdd(q)
					.then(function(res) {
						that.isOpen = false;
						that.attr.cartAttr = false;
						if (news) {
							uni.navigateTo({
								url: '/pages/users/order_confirm/index?cartId=' + res.data.cart_id
							});
						} else {
							that.$util.Tips({
								title: "添加购物车成功",
								success: () => {
									that.getCartCount(true);
								}
							});
						}
					})
					.catch(res => {
						that.isOpen = false;
						return that.$util.Tips({
							title: res
						});
					});
			},
			/**
			 * 获取购物车数量
			 * @param boolean 是否展示购物车动画和重置属性
			 */
			getCartCount: function(isAnima) {
				let that = this;
				const isLogin = that.isLogin;
				if (isLogin) {
					getCartCounts().then(res => {
						that.CartCount = res.data[0].count;
						//加入购物车后重置属性
						if (isAnima) {
							that.animated = true;
							setTimeout(function() {
								that.animated = false;
							}, 500);
						}
					});
				}
			},
			/**
			 * 立即购买
			 */
			goBuy: function(e) {
				if (this.isLogin === false) {
					toLogin()
				} else {
					this.goCat(true);
				}
			},
			/**
			 * 分享打开
			 *
			 */
			listenerActionSheet: function() {
				if (this.isLogin === false) {
					toLogin()
				} else {
					// #ifdef H5
					if (this.$wechat.isWeixin() === true) {
						this.weixinStatus = true;
					}
					// #endif
					this.posters = true;
				}
			},
			// 分享关闭
			listenerActionClose: function() {
				this.posters = false;
			},
			//隐藏海报
			posterImageClose: function() {
				this.posterImageStatus = false
			},
			//替换安全域名
			setDomain: function(url) {
				url = url ? url.toString() : '';
				//本地调试打开,生产请注销
				if (url.indexOf("https://") > -1) return url;
				else return url.replace('http://', 'https://');
			},
			/**
			 * 获取产品分销二维码
			 * @param function successFn 下载完成回调
			 *
			 */
			downloadFilePromotionCode: function(successFn) {
				let that = this;
				let type;
				// #ifndef MP
				type = 'wechat'
				// #endif
				// #ifdef MP
				type = 'routine'
				// #endif
				getProductCode(that.id, {
					type: type,
					product_type: 4
				}).then(async res => {
					this.codeImg = res.data.url;
					that.$set(that, 'isDown', false);
				}).catch(err => {
					that.$util.Tips({
						title: err
					});
					that.posters = false;
					that.$set(that, 'isDown', false);
					that.$set(that, 'PromotionCode', '');
				});
			},
			// 小程序关闭分享弹窗；
			goFriend: function() {
				this.posters = false;
			},
			/**
			 * 生成海报
			 */
			async goPoster() {
				if (this.posterImage) {
					this.posterImageStatus = true
					this.posters = false
					return
				}
				let that = this;
				let arr2
				that.posters = false;
				that.$set(that, 'canvasStatus', true);
				uni.showLoading({
					title: '海报生成中',
					mask: true
				});
				// #ifdef MP || APP-PLUS
				arr2 = [that.posterbackgd, await this.fileStoreImage(this.storeImage), await this.fileStoreImage(
					this.codeImg), await that.fileStoreImage(that.share_pic)];
				// #endif
				// #ifdef H5
				arr2 = [that.posterbackgd, await this.imgToBase(that.storeImage), await this.imgToBase(this.codeImg), await that.imgToBase(that.share_pic)];
				// #endif
				//生成推广海报
				that.$util.goodsPosterCanvas(arr2, that.storeInfo.store_name, that.storeInfo.price, that.site_name, that.storeInfo.ot_price, function(tempFilePath) {
					that.$set(that, 'posterImage', tempFilePath);
					that.$set(that, 'posterImageStatus', true);
					that.$set(that, 'canvasStatus', false);
					that.$set(that, 'actionSheetHidden', !that.actionSheetHidden);
				}, (err) => {
					that.$set(that, 'canvasStatus', false);
				});
			},
			/*
			 * 保存到手机相册
			 */
			savePosterPath: function() {
				let that = this;
				// #ifdef MP
				uni.getSetting({
					success(res) {
						if (!res.authSetting['scope.writePhotosAlbum']) {
							uni.authorize({
								scope: 'scope.writePhotosAlbum',
								success() {
									uni.saveImageToPhotosAlbum({
										filePath: that.posterImage,
										success: function(res) {
											that.posterImageClose();
											that.$util.Tips({
												title: '保存成功',
												icon: 'success'
											});
										},
										fail: function(res) {
											that.$util.Tips({
												title: '保存失败'
											});
										}
									})
								}
							})
						} else {
							uni.saveImageToPhotosAlbum({
								filePath: that.posterImage,
								success: function(res) {
									that.posterImageClose();
									that.$util.Tips({
										title: '保存成功',
										icon: 'success'
									});
								},
								fail: function(res) {
									that.$util.Tips({
										title: '保存失败'
									});
								},
							})
						}
					}
				})
				// #endif
				// #ifdef APP-PLUS
				uni.saveImageToPhotosAlbum({
					filePath: that.posterImage,
					success: function(res) {
						that.posterImageClose();
						that.$util.Tips({
							title: '保存成功',
							icon: 'success'
						});
					},
					fail: function(res) {
						that.$util.Tips({
							title: '保存失败'
						});
					},
				})
				// #endif
			},
			//#ifdef H5
			ShareInfo() {
				let data = this.storeInfo;
				let href = location.href;
				if (this.$wechat.isWeixin()) {
					getUserInfo().then(res => {
						href =
							href.indexOf("?") === -1 ?
							href + "?spid=" + res.data.uid :
							href + "&spid=" + res.data.uid;
						let configAppMessage = {
							desc: data.store_info,
							title: data.store_name,
							link: href,
							imgUrl: data.image
						};
						this.$wechat.wechatEvevt([
							"updateAppMessageShareData",
							"updateTimelineShareData",
							"onMenuShareAppMessage",
							"onMenuShareTimeline"
						], configAppMessage).then(res => {
							console.log(res, '=============================>>WXAPI');
						}).catch(err => {
							console.log(err);
						})
					});
				}
			},
			//#endif
			async imgToBase(url) {
				let res = await imgToBase({
					image: url
				})
				return res.data.image
			},
			//图片转符合安全域名路径
			fileStoreImage(url) {
				// #ifdef MP
				let ishttps = url.split('//')[0] == 'https:'
				if (!ishttps) {
					url = 'https://'+url.split('//')[1]
				}
				// #endif
				return new Promise((resolve, reject) => {
					let that = this;
					uni.downloadFile({
						url: url,
						success: function(res) {
							resolve(res.tempFilePath);
						},
						fail: function() {
							return that.$util.Tips({
								title: ''
							});
						}
					});
				})
			},
			//复制口令
			copyPwd(){
				let that = this;
				copyPasswordApi({
					id: that.id,
					product_type: 4
				}).then(async res => {
					that.copyUrl = res.data.str;
					that.posters = false
					that.isCopy = true;
				})
			},
			closeCopy(){
				this.isCopy = false
			},
		},
	}
</script>
<style scoped lang="scss">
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
	.font-bg-red{
		position: relative;
		top: -3rpx;
		background-color: var(--view-theme);
		// border: 1px solid var(--view-theme);
	}
	.p-color {
		color: var(--view-priceColor);
	}
	.t-color {
		color: var(--view-theme);
	}
	.product-con .nav {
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
		.num {
			font-size: 48rpx;
		}
	}
	page {
		background-color: #f5f5f5;
	}
	.orig_price {
		text-decoration: line-through;
		font-weight: normal;
		margin-left: 10rpx;
	}
	.font-gray {
		color: #82848F;
	}
	.product-con .notice {
		width: 100%;
		height: 62rpx;
		background-color: var(--view-minorColor);
		padding: 0 30rpx;
		box-sizing: border-box;
	}
	.product-con .notice .num {
		font-size: 24rpx;
	}
	.product-con .notice .num .iconfont {
		font-size: 30rpx;
		vertical-align: -3rpx;
		margin-right: 20rpx;
	}
	.product-con .notice .num .line {
		color: #282828;
		margin-left: 15rpx;
	}
	.product-con .notice .swiper {
		height: 100%;
		width: 360rpx;
		line-height: 62rpx;
		overflow: hidden;
		margin-left: 14rpx;
	}
	.product-con .notice .swiper swiper {
		height: 100%;
		width: 100%;
		overflow: hidden;
		font-size: 24rpx;
		color: #282828;
	}
	.product-con .assemble {
		background-color: #fff;
	}
	.product-con .assemble .item {
		padding-right: 30rpx;
		margin-left: 30rpx;
		height: 132rpx;
	}
	.product-con .assemble .item .pictxt {
		width: 295rpx;
	}
	.product-con .assemble .item .pictxt .text {
		width: 194rpx;
	}
	.product-con .assemble .item .pictxt .pictrue {
		width: 80rpx;
		height: 80rpx;
	}
	.product-con .assemble .item .pictxt .pictrue image {
		width: 100%;
		height: 100%;
		border-radius: 50%;
	}
	.product-con .assemble .item .right .lack {
		font-size: 24rpx;
		color: #333333;
	}
	.product-con .assemble .item .right .time {
		position: relative;
		left: -10rpx;
		font-size: 22rpx;
		color: #82848f;
		margin-top: 5rpx;
		display: inline;
	}
	.product-con .assemble .item .right .spellBnt {
		font-size: 24rpx;
		color: #fff;
		width: 140rpx;
		height: 50rpx;
		border-radius: 50rpx;
		background-image: linear-gradient(to right, var(--view-bntColor21) 0%, var(--view-bntColor22) 100%);
		text-align: center;
		line-height: 50rpx;
		margin-left: 30rpx;
	}
	.product-con .assemble .item .right .spellBnt .iconfont {
		font-size: 25rpx;
		margin-left: 5rpx;
	}
	.product-con .assemble .more {
		font-size: 24rpx;
		color: #282828;
		text-align: center;
		height: 90rpx;
		line-height: 90rpx;
	}
	.product-con .assemble .more .iconfont {
		margin-left: 13rpx;
		font-size: 25rpx;
	}
	.product-con .nav .time {
		font-size: 20rpx;
		color: #fff;
		text-align: center;
	}
	.product-con .nav .iconfont {
		color: #fff;
		font-size: 30rpx;
		margin-left: 20rpx;
	}
	.product-con .wrapper {
		padding: 32rpx 32rpx 26rpx;
		width: 100%;
		box-sizing: border-box;
	}
	.product-con .attribute .atterTxt1{
		color: #282828;
		&.hasAttr{
			&:after{
				content: "";
				display: inline-block;
				position: relative;
				top: -6rpx;
				margin: 0 6rpx;
				width: 5rpx;
				height: 5rpx;
				background-color: #282828;
				border-radius: 100%;
			}
			&:last-child{
				&:after{
					display: none;
				}
			}
		}
	}
	.product-con .guaranteeAttr{
		display: inline-block;
		width: 560rpx;
		overflow: hidden;white-space: nowrap;text-overflow: ellipsis;
	}
	.product-con .price_text {
		display: inline-block;
		width: 90rpx;
		height: 30rpx;
		background: url(~pages/activity/static/images/presell_text.png);
		background-size: 100%;
		color: #FD6523;
		font-size: 22rpx;
		line-height: 30rpx;
		text-align: center;
		margin-left: 27rpx;
		position: relative;
		top: -8rpx;
	}
	.product-con .wrapper .introduce {
		margin: 0;
		padding-right: 40rpx;
		position: relative;
		margin: 20rpx 0 0;
		.icon-fenxiang {
			position: absolute;
			top: 0;
			right: 0;
		}
	}
	.product-con .wrapper .introduce .infor {
		width: 570rpx;
	}
	.product-con .wrapper .introduce .iconfont {
		font-size: 37rpx;
		color: #515151;
	}
	.product-con .wrapper .label {
		margin: 18rpx 0 0 0;
		font-size: 24rpx;
		color: #82848f;
	}
	.product-con .wrapper .label .stock {
		width: 255rpx;
		margin-right: 28rpx;
	}
	.product-con .playWay {
		background-color: #fff;
		padding: 0 30rpx;
		margin-top: 20rpx;
		font-size: 28rpx;
		color: #282828;
	}
	.product-con .playWay .title {
		height: 86rpx;
		border-bottom: 1px solid #eee;
	}
	.product-con .playWay .title .iconfont {
		margin-left: 13rpx;
		font-size: 28rpx;
		color: #717171;
	}
	.product-con .playWay .way {
		min-height: 110rpx;
		font-size: 26rpx;
		color: #282828;
	}
	.product-con .playWay .way .iconfont {
		color: #cdcdcd;
		font-size: 40rpx;
		margin: 0 35rpx;
	}
	.product-con .playWay .way .item .num {
		font-size: 34rpx;
		margin-right: 6rpx;
		width: 17px;
		height: 28px;
		display: inline-block;
		vertical-align: middle;
	}
	.product-con .playWay .way .item .tip {
		font-size: 22rpx;
		color: #a5a5a5;
		margin-top: -4rpx;
	}
	.product-con .playWay .way .way_text {
		position: relative;
		top: 4rpx;
	}
	.head-bar {
		background: #fff;
	}
	.generate-posters {
		width: 100%;
		height: 170rpx;
		background-color: #fff;
		position: fixed;
		left: 0;
		bottom: 0;
		z-index: 388;
		transform: translate3d(0, 100%, 0);
		transition: all 0.3s cubic-bezier(0.25, 0.5, 0.5, 0.9);
		border-top: 1px solid #eee;
	}
	.generate-posters.on {
		transform: translate3d(0, 0, 0);
	}
	.generate-posters .item {
		/* #ifdef H5 */
		flex: 50%;
		/* #endif */
		/* #ifndef H5 */
		flex: 33.33%;
		/* #endif */
		text-align: center;
		font-size: 30rpx;
		&.item3{
			flex: 33.33%
		}
	}
	.generate-posters .item .iconfont {
		font-size: 80rpx;
		color: #5eae72;
	}
	.generate-posters .item .iconfont.icon-haibao {
		color: #5391f1;
	}
	.generate-posters .item .iconfont.icon-fuzhikouling1 {
		color: #FBB324;
	}
	.product-con .mask {
		z-index: 88;
	}
	.product-con .footer {
		padding: 0 20rpx 0 40rpx;
		position: fixed;
		left: 0;
		bottom: 0;
		width: 100%;
		box-sizing: border-box;
		height: 100rpx;
		height: calc(100rpx + constant(safe-area-inset-bottom)); ///兼容 IOS<11.2/
		height: calc(100rpx + env(safe-area-inset-bottom)); ///兼容 IOS>11.2/
		background-color: #fff;
		z-index: 277;
		border-top: 1px solid #f0f0f0;
		&.footpl{
			padding-left: 70rpx;
		}
	}
	.product-con .footer .item {
		font-size: 18rpx;
		color: #666;
		text-align: center;
	}
	.product-con .footer .item .iconfont {
		text-align: center;
		font-size: 40rpx;
	}
	.product-con .footer .item .iconfont.icon-shoucang1 {
		color: var(--view-priceColor);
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
		width: 444rpx;
		height: 76rpx;
	}
	.product-con .footer .bnt .bnts {
		width: 222rpx;
		text-align: center;
		line-height: 76rpx;
		color: #fff;
		font-size: 28rpx;
	}
	.product-con .footer .bnt .joinCart {
		border-radius: 50rpx 0 0 50rpx;
		background-image: linear-gradient(to right, var(--view-bntColor11) 0%, var(--view-bntColor12) 100%);
	}
	.product-con .footer .bnt .buy {
		border-radius: 0 50rpx 50rpx 0;
		background-image: linear-gradient(to right, var(--view-bntColor21) 0%, var(--view-bntColor22) 100%);
	}
	.product-con .footer .bnt .joinCart[disabled] {
		background: #bbb;
	}
	.product-con .footer .bnt .buy[disabled] {
		background: #bbb;
	}	
	button {
		padding: 0;
		margin: 0;
		line-height: normal;
		background-color: #fff;
	}
	button::after {
		border: 0;
	}
	action-sheet-item {
		padding: 0;
		height: 240rpx;
		align-items: center;
		display: flex;
	}
	.contact {
		font-size: 16px;
		width: 50%;
		background-color: #fff;
		padding: 8rpx 0;
		border-radius: 0;
		margin: 0;
		line-height: 2;
	}
	.contact::after {
		border: none;
	}
	.canvas {
		z-index: 300;
		width: 750px;
		height: 1190px;
	}
	.poster-pop {
		width: 600rpx;
		height: 897rpx;
		position: fixed;
		left: 50%;
		transform: translateX(-50%);
		z-index: 399;
		top: 50%;
		margin-top: -500rpx;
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
	.mask {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-color: rgba(0, 0, 0, 0.6);
		z-index: 300;
	}
	.share-box {
		z-index: 1000;
		position: fixed;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		image {
			width: 100%;
			height: 100%;
		}
	}
	.store-wrapper {
		margin-top: 20rpx;
		background-color: #fff;
		.store-hd {
			padding: 30rpx;
			border-bottom: 1px solid #F5F5F5;
			.store-info {
				position: relative;
				display: flex;
				.logo {
					width: 86rpx;
					height: 86rpx;
					image {
						width: 86rpx;
						height: 86rpx;
						border-radius: 6rpx;
					}
				}
				.info {
					display: flex;
					flex-direction: column;
					justify-content: center;
					margin-left: 20rpx;
					.name {
						font-size: 28rpx;
						color: #282828;
						font-weight: bold;
					}
					.txt {
						margin-top: 8rpx;
						color: #666666;
						font-size: 22rpx;
					}
				}
				.link {
					position: absolute;
					right: 0;
					top: 50%;
					transform: translateY(-50%);
					display: flex;
					align-items: center;
					justify-content: center;
					width: 114rpx;
					height: 50rpx;
					line-height: 50rpx;
					background-image: linear-gradient(-90deg, var(--view-bntColor21) 0%, var(--view-bntColor21) 100%);
					border-radius: 25rpx;
					color: #fff;
				}
			}
			.score-wrapper {
				display: flex;
				justify-content: space-between;
				margin-top: 30rpx;
				.item {
					color: #948D8C;
					font-size: 26rpx;
					text {
						margin-left: 10rpx;
						color: var(--view-priceColor);
					}
				}
			}
		}
		.con-box {
			padding: 20rpx 0 20rpx 30rpx;
			.title {
				font-size: 28rpx;
				color: #282828;
				margin-bottom: 20rpx;
			}
			.img-box {
				display: flex;
				.img-item {
					width: 206rpx;
					margin-right: 15rpx;
					image,uni-image {
						width: 206rpx;
						height: 206rpx;
						border-radius: 16rpx;
					}
					.txt {
						.title {
							font-size: 28rpx;
							color: #282828;
						}
						.price {
							color: var(--view-priceColor);
							font-size: 28rpx;
							text {
								font-size: 20rpx;
							}
						}
					}
				}
			}
		}
	}
	.head-wrapper {
		z-index: 999;
		display: flex;
		align-items: center;
		position: fixed;
		left: 30rpx;
		top: 0;
	}
	.head-menu {
		display: flex;
		align-items: center;
		height: 58rpx;
		width: 158rpx;
		background: rgba(255,255,255,0.302);
		border: 2rpx solid rgba(0,0,0,0.0588);
		border-radius: 29rpx;
		.iconfont {
			flex: 1;
			text-align: center;
			color: #000000;
			box-sizing: border-box;
			&.icon-fanhui2 {
				border-right: 1px solid rgba(0,0,0,0.2);;
			}
		}
	}
	.atmosphere {
		&.share {
			align-items: flex-start;
			padding: 20rpx 0 0 !important;
			.introduce {
				flex: 1;
				margin-top: 0;
			}
		}
	}
</style>
