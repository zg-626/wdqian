<template>
	<view :style="viewColor">
		<view class='cash-withdrawal' :hidden='!loading'>
			<view class='nav acea-row  row-between-wrapper'>
				<view class='name'>提现至</view>
				<view class='input'>
					<view class="more-content" @click="goPay(currentTab)">
						<view class="more-content-left">
							<view class="type-icon" :style="[{backgroundColor: handlePayColor()}]">
								<view class="iconfont bankicon" :class="navList[currentTab]['icon']"></view>
							</view>
							<text>{{navList[currentTab]["name"]}}</text>
						 </view>
						 <view class="moreicon">
							<view class='iconfont icon-jiantou'></view>
						 </view>
					</view>
				</view>
			</view>
			<view class='wrapper'>
				<view :hidden='currentTab != 0' class='list'>
					<form @submit="subCash" report-submit='true'>
						<view class='item acea-row row-between-wrapper'>
							<view class='name'>持卡人</view>
							<view class='input'><input placeholder='请输入持卡人姓名' placeholder-class='placeholder' name="name" v-model="name"></input></view>
						</view>
						<view class='item acea-row row-between-wrapper'>
							<view class='name'>卡号</view>
							<view class='input'><input type='number' placeholder='请填写卡号' placeholder-class='placeholder' name="bank_code" v-model="bank_code"></input></view>
						</view>
						<view class='item acea-row row-between-wrapper' v-if="array.length>0">
							<view class='name'>银行</view>
							<view class='input'>
								<picker @change="bindPickerChange" :value="index" :range="array" range-key="name">
									<text class='Bank'>{{array[index]["name"]}}</text>
									<text class='iconfont icon-qiepian38'></text>
								</picker>
							</view>
						</view>
						<view class='item acea-row row-between-wrapper'>
							<view class='name'>支行信息</view>
							<view class='input'><input placeholder='请输入支行信息' placeholder-class='placeholder' name="bank" v-model="bank"></input></view>
						</view>
						<view class='item acea-row row-between-wrapper'>
							<view class='name'>提现</view>
							<view class='input'><input :placeholder='"最低提现金额"+minPrice' placeholder-class='placeholder' name="extract_money"
								 type='digit' v-model="extract_money"></input></view>
						</view>
						<view class='tip mt25'>
							当前可提现金额: <text class="price">￥{{storeInfo.balance || 0}}</text>
						</view>
						<view class="btn-submit">
							<button formType="submit" :disabled="load" class='bnt b-color' :class="load ? 'disabled' : ''" >提现</button>
						</view>
					</form>
				</view>
				<view :hidden='currentTab != 1' class='list'>
					<form @submit="subCash" report-submit='true'>
						<view v-if="!sys_extension_type" class="">
							<view class='item acea-row row-between-wrapper'>
								<view class='name'>账号</view>
								<view class='input'><input placeholder='请填写您的微信账号' placeholder-class='placeholder' name="wechat"></input></view>
							</view>
							<view class='item acea-row row-between-wrapper'>
								<view class='name'>提现</view>
								<view class='input'><input :placeholder='"最低提现金额"+minPrice' placeholder-class='placeholder' name="extract_money"
									 type='digit' v-model="extract_money"></input></view>
							</view>
							<view class='item acea-row row-between-wrapper uploadItem'>
								<view class='name'>收款码</view>
								<view class='input upload acea-row row-middle'>
									<view class='picture' v-for="(item,index) in pics" :key="index">
										<image :src='item'></image>
										<text class='iconfont icon-guanbi1' @click='DelPic(index)'></text>
									</view>
									<view class='picture acea-row row-center-wrapper row-column' @click='uploadpic' v-if="pics.length < 1">
										<text class='iconfont icon-icon25201'></text>
										<view>上传图片</view>
									</view>
								</view>
							</view>

							<view class='tip mt25'>
								当前可提现金额: <text class="price">￥{{storeInfo.balance || 0}}</text>
							</view>
							<button formType="submit" :disabled="load" class='bnt b-color' :class="load ? 'disabled' : ''" >提现</button>
						</view>
						<view v-else class="auto_arrival">
							<view class='tip'>当前可提现金额: <text class="price">￥{{storeInfo.balance || 0}}</text>
							</view>
							<view class='input'><input placeholder-class='placeholder1' name="extract_money"
								 type='digit' :placeholder="placeholderValue" @focus="placeholderValue = ''" v-model="extract_money"></input>
							</view>
							<view class="btn-submit">
							    <button formType="submit" :disabled="load" class='bnt b-color' :class="load ? 'disabled' : ''" >提现</button>
							</view>
						</view>
					</form>
				</view>
				<view :hidden='currentTab != 2' class='list'>
					<form @submit="subCash" report-submit='true'>
						<view class='item acea-row row-between-wrapper'>
							<view class='name'>账号</view>
							<view class='input'><input placeholder='请填写您的支付宝账号' placeholder-class='placeholder' name="alipay"></input></view>
						</view>
						<view class='item acea-row row-between-wrapper'>
							<view class='name'>提现</view>
							<view class='input'><input :placeholder='"最低提现金额"+minPrice' placeholder-class='placeholder' name="extract_money"
								 type='digit' v-model="extract_money"></input></view>
						</view>
						<view class='item acea-row row-between-wrapper uploadItem'>
							<view class='name'>收款码</view>
							<view class='input upload acea-row row-middle'>
								<view class='picture' v-for="(item,index) in pics" :key="index">
									<image :src='item'></image>
									<text class='iconfont icon-guanbi1' @click='DelPic(index)'></text>
								</view>
								<view class='picture acea-row row-center-wrapper row-column' @click='uploadpic' v-if="pics.length < 1">
									<text class='iconfont icon-icon25201'></text>
									<view>上传图片</view>
								</view>
							</view>
						</view>
						<view class='tip mb25'>
							当前可提现金额: <text class="price">￥{{storeInfo.balance || 0}}</text>
						</view>
						<view class="btn-submit">
						  <button formType="submit" :disabled="load" class='bnt b-color' :class="load ? 'disabled' : ''" >提现</button>
						</view>
					</form>
				</view>
			</view>
		</view>
		<cash :payMode='pay_type' :pay_close="pay_close" @payClose="payClose" @onChangeFun="onChangeFun" :order_id="currentTab"></cash>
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
		getWithdraw
	} from '@/api/store.js';
	import { mapGetters } from "vuex";
	import cash from '@/components/cash';
	import { configMap } from '@/utils';
	import { toLogin } from '@/libs/login.js';
    import { getStatistics } from '@/api/merchant';
	export default {
		components: {
			cash,
		},
		data() {
			return {
				navList: [{
						'id': '0',
						'ids': 1,
						'name': '银行卡',
						'icon': 'icon-yinhangqia',
						'bg_color': '#FE960F'
					},
					// {
					// 	'id': '1',
					// 	'ids': 2,
					// 	'name': '微信',
					// 	'icon': 'icon-weixin2',
					// 	'bg_color': '#41B035'
					// },
					// {
					// 	'id': '2',
					// 	'ids': 3,
					// 	'name': '支付宝',
					// 	'icon': 'icon-icon34',
					// 	'bg_color': '#00A9F2'
					// }
				],
				currentTab: '0',
				extract_money: '',
				index: 0,
				array: [], // 提现银行
				minPrice: 0.00, // 最低提现金额
				storeInfo: {
					balance: 0 // 或者 '0.00'
				},
				isClone: false,
				loading: true,
				load: false,
				pics: [], // 收款码
				alipay: '', // 支付宝账号
				alipay_code: '', // 支付宝收款码
				wechat: '', // 微信账号
				wechat_code: '', // 微信收款码
				placeholderValue: '0.00',
				payColor: '',
				pay_close: false,
				name: '',
				bank: '',
				bank_code: '',
				pay_type: [],
				mer_id: '', // 商户ID
				financial_type: '', // 收款类型
			};
		},
		computed: {
			...mapGetters(['isLogin','viewColor']),
			... configMap(['sys_extension_type', 'withdraw_type'])
		},
		watch: {
			withdraw_type: {
				handler(){
					this.loadType()
				},
				immediate: true
			}
		},
		onLoad(options) {
			if (this.isLogin) {
				this.mer_id = options.mer_id || uni.getStorageSync('mer_id');
				this.getStoreInfo(this.mer_id);
				this.getBankList();
			} else {
				toLogin()
			}
		},
		methods: {
			loadType(){
				// 直接使用所有支付方式，不进行过滤
				this.pay_type = this.navList;
				this.currentTab = this.pay_type.length > 0 ? this.pay_type[0].id : '0';
			},
			/*获取商户信息*/
			getStoreInfo(id){
				getStatistics(id).then(res =>{
                    console.log(res.data.mer_money);
                    
                    this.storeInfo.balance= res.data.mer_money
                    
                    
                })
			
				this.minPrice = 100.00; // 设置最低提现金额
			},
			/*获取银行列表*/
			getBankList() {
				// 这里可以调用获取银行列表的API
				// 暂时使用模拟数据
				this.array = [
					{name: '工商银行', id: 1},
					{name: '农业银行', id: 2},
					{name: '建设银行', id: 3},
					{name: '中国银行', id: 4}
				];
			},
			swichNav: function(current) {
				this.currentTab = current;
				this.load = false;
				// 切换提现方式时清空图片和对应的code
				this.pics = [];
				this.wechat_code = '';
				this.alipay_code = '';
			},
			bindPickerChange: function(e) {
				this.index = e.detail.value;
			},
			handlePayColor: function() {
				let str = ''
				if (this.currentTab == 1) {
					str = '#41B035'
				} else if (this.currentTab == 2) {
					str = '#00A9F2'
				} else {
					str = '#FE960F'
				}
				return str
			},
			uploadpic: function() {
				let that = this;
				that.$util.uploadImageOne('upload/image', function(res) {
					that.pics.push(res.data.path);
					that.$set(that, 'pics', that.pics);
					// 根据当前选择的提现方式设置不同的收款码
					if (that.currentTab == 1) { // 微信
						that.$set(that, 'wechat_code', that.pics[0]);
					} else if (that.currentTab == 2) { // 支付宝
						that.$set(that, 'alipay_code', that.pics[0]);
					}
				});
			},
			/**
			 * 删除图片
			 */
			DelPic: function(index) {
				let that = this,
				pic = this.pics[index];
				that.pics.splice(index, 1);
				that.$set(that, 'pics', that.pics);
				// 清空对应的收款码变量
				if (that.currentTab == 1) { // 微信
					that.wechat_code = '';
				} else if (that.currentTab == 2) { // 支付宝
					that.alipay_code = '';
				}
			},
			subCash: function(e) {
			    let that = this,
			    value = e.detail.value;
			    if(that.load) return;
			    
			    // 根据不同的提现方式设置不同的参数
			    if (that.currentTab == 0) { // 银行卡
			        if (value.name.length == 0) return this.$util.Tips({
			            title: '请填写持卡人姓名'
			        });
			        if (value.bank_code.length == 0) return this.$util.Tips({
			            title: '请填写卡号'
			        });
			        that.financial_type = 1; // 银行卡
			        value.bank = (that.array && that.array.length) ? that.array[that.index].name : '';
			    } else if (that.currentTab == 1) { // 微信
			        that.financial_type = 2; // 微信
			        if(!this.sys_extension_type){
			            // value.wechat_code = that.wechat_code; // 微信收款码从 that.wechat_code 获取
			            if (value.wechat.length == 0) return this.$util.Tips({
			                title: '请填写微信号'
			            });
			            if (!that.wechat_code) return this.$util.Tips({ // 校验 that.wechat_code
			                title: '请上传收款码'
			            });
			        }
			    } else if (that.currentTab == 2) { // 支付宝
			        that.financial_type = 3; // 支付宝
			       
			        if (!value.alipay) return this.$util.Tips({ // value.alipay 来自表单的 name="alipay"
			            title: '请填写账号'
			        });
			        if (!that.alipay_code) return this.$util.Tips({ // 校验 that.alipay_code
			            title: '请上传收款码'
			        });
			    }
			    
			    if (value.extract_money.length == 0) return this.$util.Tips({
			        title: '请填写提现金额'
			    });
			    // if (Number(value.extract_money) < that.minPrice) return this.$util.Tips({
			    // 	title: '提现金额不能低于' + that.minPrice
			    // });
			    
			    // 构建提现请求参数
			    let params = {
			        mer_id: that.mer_id,
			        financial_type: that.financial_type,
			        extract_money: value.extract_money
			    };
			    
			    // 根据不同提现方式添加不同参数
			    if (that.financial_type === 1) {
			        params.name = value.name;
			        params.bank = value.bank;
			        params.bank_code = value.bank_code;
			    } else if (that.financial_type === 2) { // 微信
			        if (!that.sys_extension_type) {
			            params.wechat = value.wechat;
			            params.wechat_code = that.wechat_code; // 使用 that.wechat_code
			        }
			    } else if (that.financial_type === 3) { // 支付宝
			        params.alipay = value.alipay; // value.alipay 来自表单的 name="alipay"
			        params.alipay_code = that.alipay_code; // 使用 that.alipay_code
			    }
			    
			    that.load = true;
			    getWithdraw(params).then(res => {
			        that.getStoreInfo( this.mer_id);
			        that.load = false;
			        that.$util.Tips({
			            title: res.message || '提现申请成功',
			            icon: 'success'
			        });
			        setTimeout(function(){
			            uni.navigateBack();
			        }, 1000);
			    }).catch(err => {
			        that.load = false;
			        return that.$util.Tips({
			            title: err
			        });
			    });
			},
			/**
			 * 打开支付组件
			 */
			goPay: function(pay_price) {
				this.$set(this, 'pay_close', true);
			},
			/**
			 * 关闭支付组件
			 */
			payClose: function() {
				this.pay_close = false;
			},
			onChangeFun: function(e) {
				let opt = e;
				let action = opt.action || null;
				let value = opt.value != undefined ? opt.value : null;
				(action && this[action]) && this[action](value);
				this.currentTab = opt.type;
				// 切换提现方式时清空图片和对应的code
				this.pics = [];
				this.wechat_code = '';
				this.alipay_code = '';
			},
		}
	}
</script>

<style lang="scss" scoped>
	page {
		background-color: #F5F5F5 !important;
	}
  .mt25{
		margin-top: 25rpx;
	}
	.cash-withdrawal .nav {
		height: 130rpx;
		padding: 0 30rpx;
		font-size: 30rpx;
		margin-bottom: 20rpx;
		background-color: #fff;
	}
	.b-color{background-color: var(--view-theme);}
	.cash-withdrawal .nav .input {
		width: 505rpx;
		.more-content{
			display: flex;
			align-items: center;
			.more-content-left{
				width: 90%;
				.type-icon{
					display: inline-block;
					width: 56rpx;
					height: 56rpx;
					text-align: center;
					line-height: 56rpx;
					background-color: #FE960F;
					margin-right: 20rpx;
					border-radius: 50%;
					.bankicon{
						font-size: 36rpx;
						color: #FFFFFF;
					}
				}
			}
			.moreicon{
				width: 10%;
				text-align: right;
			}
		}
	}
	.cash-withdrawal .nav .item {
		font-size: 26rpx;
		flex: 1;
		text-align: center;
	}
	.cash-withdrawal .nav .item~.item {
		border-left: 1px solid #f0f0f0;
	}
	.cash-withdrawal .nav .item .iconfont {
		width: 40rpx;
		height: 40rpx;
		border-radius: 50%;
		border: 2rpx solid #e93323;
		text-align: center;
		line-height: 37rpx;
		margin: 0 auto 6rpx auto;
		font-size: 22rpx;
		box-sizing: border-box;
	}
	.cash-withdrawal .nav .item .iconfont.on {
		background-color: #e93323;
		color: #fff;
		border-color: #e93323;
	}
	.cash-withdrawal .nav .item .line {
		width: 2rpx;
		height: 20rpx;
		margin: 0 auto;
		transition: height 0.3s;
	}
	.cash-withdrawal .nav .item .line.on {
		height: 39rpx;
	}
	.cash-withdrawal .wrapper .list {
		padding: 0 30rpx;
		background-color: #fff;
	}
	.cash-withdrawal .wrapper .list .item {
		border-bottom: 1px solid #eee;
		height: 107rpx;
		font-size: 30rpx;
		color: #333;
		&.uploadItem {
			border-bottom: none;
			height: auto;
			.name {
				height: 107rpx;
			}
		}
	}
	.picture {
		width: 70px;
		height: 70px;
		margin: 0 0 17px 0;
		position: relative;
		font-size: 11px;
		color: #bbb;
		border: 0.5px solid #ddd;
		box-sizing: border-box;
		margin-top: 40rpx;
		uni-image,image {
			width: 100%;
			height: 100%;
			border-radius: 1px;
		}
		.icon-guanbi1 {
			font-size: 22px;
			position: absolute;
			top: -10px;
			right: -10px;
			color: #fc4141;
		}
	}
	.cash-withdrawal .wrapper .list .item .name {
		width: 130rpx;
	}
	.cash-withdrawal .wrapper .list .item .input {
		width: 505rpx;
	}
	.cash-withdrawal .wrapper .list .item .input .placeholder {
		color: #bbb;
	}
	.cash-withdrawal .placeholder1 {
		font-size: 46rpx;
	}
	.cash-withdrawal .wrapper .list .tip {
		font-size: 26rpx;
		color: #999;
		margin-bottom: 25rpx;
	}
   .cash-withdrawal .wrapper .list .btn-submit{
	   background-color: #F5F5F5;
	   margin: 0 -30rpx;
	   padding: 64rpx 30rpx;
   }
	.cash-withdrawal .wrapper .list .bnt {
		font-size: 32rpx;
		color: #fff;
		width: 690rpx;
		height: 90rpx;
		text-align: center;
		border-radius: 50rpx;
		line-height: 90rpx;
		::v-deep &.disabled {
			background: #E3E3E3!important;
			pointer-events: none;
		}
	}
	.cash-withdrawal .wrapper .list .tip2 {
		font-size: 26rpx;
		color: #999;
		text-align: center;
		margin: 44rpx 0 20rpx 0;
	}
	.cash-withdrawal .wrapper .list .value {
		height: 135rpx;
		line-height: 135rpx;
		border-bottom: 1px solid #eee;
		width: 690rpx;
		margin: 0 auto;
	}
	.cash-withdrawal .wrapper .list .value input {
		font-size: 80rpx;
		color: #282828;
		height: 135rpx;
		text-align: center;
	}
	.cash-withdrawal .wrapper .list .value .placeholder2 {
		color: #bbb;
	}
	.price {
		color: var(--view-priceColor);
	}
	.Bank {
		display: block;
		width: 100%;
		text-overflow: ellipsis;
		overflow: hidden;
		white-space: nowrap;
	}
	.auto_arrival{
		text-align: center;
		padding: 20rpx 0 0 0;
		.input{
			width: 100%;
			border-bottom: 1px solid #eee;
			margin-top: 10rpx;
			color: #999;
			height: 120rpx;
			::v-deep uni-input,input{
				height: 120rpx;
				font-size: 40rpx;
			}
		}
	}
	 uni-toast.uni-mask{
		background-color: rgba(0,0,0,0.5) !important;
	}
</style>