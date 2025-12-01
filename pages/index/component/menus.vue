<template>
	<view :style="'padding-top:' +mbConfig+'rpx;'" v-if="menus.length">
		<view class='nav acea-row acea-row' :style="'background:'+bgColor[0].item+';margin: 0 '+prConfig+'rpx 0;border-radius:'+bgStyle+'rpx;'">
			<block v-if="rowStyle == 0">
				<scroll-view scroll-x="true" style="white-space: nowrap; display: flex" show-scrollbar="false">
					<view v-for="(item,index) in menus" :key="index" class='item' :style="'color:'+titleColor" @click="menusTap(item.info[1].value)">
						<view class='pictrue skeleton-rect'>
							<image :src='item.img' :style="'border-radius:'+menuStyle"></image>
						</view>
						<view class="menu-txt" :style="'color:'+titleColor">{{item.info[0].value}}</view>
					</view>
				</scroll-view>
			</block>		
			<block v-else v-for="(item,index) in menus" :key="index">
				<view class='item' :style="'color:'+titleColor+';width:'+number" @click="menusTap(item.info[1].value)">
					<view class='pictrue skeleton-rect'>
						<image :src='item.img' :style="'border-radius:'+menuStyle"></image>
					</view>
					<view class="menu-txt" :style="'color:'+titleColor">{{item.info[0].value}}</view>
				</view>
			</block>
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
	
	import {merPath} from "@/utils/index"
	import { getMeituan } from "@/api/api"
	export default {
		name: 'menus',
		props: {
			dataConfig: {
				type: Object,
				default: () => {}
			},
			merId:{},
			location_address: {
				type: String,
				default: ''
			}
		},
		data() {
			return {
				menus: this.dataConfig.menuConfig.list,
				bgColor: this.dataConfig.bgColor.color,
				menuStyle: this.dataConfig.menuStyle.type ? '50%' : 0,
				rowStyle: this.dataConfig.tabConfig.tabVal,  //0单行1多行
				bgStyle: this.dataConfig.bgStyle.type ? '16' : '0',
				titleColor: this.dataConfig.titleColor.color[0].item,
				mbConfig: this.dataConfig.mbConfig.val*2,
				prConfig: this.dataConfig.prConfig.val*2,
				rowNum: this.dataConfig.rowsNum.type,//0两行，1三行，2四行
				number: this.dataConfig.number.type == 0 ? '33.33%' : this.dataConfig.number.type == 1 ? '25%' : '20%',  //三个四个五个 
				mtUrl: '',
			};
		},
		created() {
			// 在组件创建时修改美团外卖和美团买菜的链接
			if (this.menus && this.menus.length > 0) {
			    // 遍历菜单项
			    for (let i = 0; i < this.menus.length; i++) {
			        if (this.menus[i].info && this.menus[i].info[0]) {
			            // 处理美团外卖
			            if (this.menus[i].info[0].value === '美团外卖') {
			                // 修改链接为一个特殊的标识符，用于在 menusTap 中识别
			                this.menus[i].info[1].value = 'MEITUAN_WAIMAI_DYNAMIC_LINK';
			            }
			            // 处理美团买菜 - 同时处理正确拼写和错误拼写的情况
			            else if (this.menus[i].info[1] && 
			                    (this.menus[i].info[1].value === 'mt_maicai' || 
			                     this.menus[i].info[1].value === 'mt_maicau' || 
			                     this.menus[i].info[0].value === '美团买菜' || 
			                     this.menus[i].info[0].value === '超市便利')) {
			                // 修改链接为一个特殊的标识符，用于在 menusTap 中识别
			                this.menus[i].info[1].value = 'MEITUAN_MAICAI_DYNAMIC_LINK';
			            }
			        }
			    }
			}
			// this.getMt()
		},
		mounted() {
			setTimeout(() => {
				// 预加载美团外卖链接，静默处理错误
				this.getMt().catch(err => {
					console.warn("预加载美团外卖链接失败 (mounted):", err.message);
				});
				
				// 预加载美团买菜链接，静默处理错误
				this.getMt('mt_maicai').catch(err => {
					console.warn("预加载美团买菜链接失败 (mounted):", err.message);
				});
			}, 1000)
		},
		methods: {
			menusTap(url) {
				console.log('点击的链接：',url);
				
				// 如果是美团外卖或美团买菜的特殊标识符，或者直接是mt_maicai/mt_maicau
				if (url === 'MEITUAN_WAIMAI_DYNAMIC_LINK' || 
				    url === 'MEITUAN_MAICAI_DYNAMIC_LINK' || 
				    url === 'mt_maicai' || 
				    url === 'mt_maicau') {
				    
				    // 确定产品类型
				    const productType = (url === 'MEITUAN_WAIMAI_DYNAMIC_LINK') ? undefined : 'mt_maicai';
				    
				    uni.showLoading({ title: '正在加载...' });
				    this.getMt(productType) // 调用 getMt 获取最新链接，传入产品类型
				        .then(fetchedUrl => {
				            uni.hideLoading();
				            if (fetchedUrl) {
				                uni.navigateTo({
				                    url: '/pages/annex/web_view/index?url=' + encodeURIComponent(fetchedUrl)
				                });
				            } else {
				                // 如果 getMt 成功但未返回有效链接 (例如API返回空)
				                uni.showToast({
				                    title: '未能获取有效链接，请稍后重试',
				                    icon: 'none'
				                });
				            }
				        })
				        .catch(error => {
				            uni.hideLoading();
				            console.error('处理美团链接时出错:', error);
				            let errMsg = '加载失败，请稍后重试';
				            if (error && error.message === '缺少定位信息') {
				                errMsg = '请允许获取定位信息后再试';
				            }
				            uni.showToast({
				                title: errMsg,
				                icon: 'none'
				            });
				        });
				    return; // 处理完毕，不再执行后续通用跳转逻辑
				}
				
				// --- 原有的其他菜单项跳转逻辑 ---
				let data = this.$util.stringIntercept(url, 1, '\?');
				data = this.$util.stringIntercept(data, 1, '\=');
				uni.setStorageSync('storeIndex', data);
				url = merPath(url, this.merId)	
				this.$util.JumpPath(url);
			},
			getMt(productType) {
				// 修改 getMt 方法使其返回一个 Promise，并支持产品类型参数
				return new Promise((resolve, reject) => {
					if (this.location_address) {
						// 准备请求参数
						const params = { 
							address: this.location_address 
						};
						
						// 如果指定了产品类型，添加到请求参数中
						if (productType) {
							params.product_type = productType;
						}
						console.log('请求参数', params);
						
						getMeituan(params)
						
						
							.then(res => {
								if (res && res.data && res.data.location) {
									this.mtUrl = res.data.location;
									console.log('获取的链接为', this.mtUrl);
									resolve(this.mtUrl); // Promise 成功，并返回获取到的链接
								} else {
									this.mtUrl = ''; // 清空可能存在的旧链接
									console.error('获取美团链接响应格式不正确:', res);
									reject(new Error('获取链接响应格式不正确'));
								}
							})
							.catch(err => {
								this.mtUrl = ''; // 清空可能存在的旧链接
								console.error('调用 getMeituan 接口失败:', err);
								reject(err); // Promise 失败
							});
					} else {
						this.mtUrl = ''; // 清空可能存在的旧链接
						console.warn('无法获取美团链接，因为缺少定位地址 (location_address)');
						reject(new Error('缺少定位信息')); // Promise 失败，因为缺少必要参数
					}
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	.nav {
		padding: 30rpx 0 0;
		.item {
			width: 20%;
			text-align: center;
			font-size: 24rpx;
			display: inline-block;
			margin-bottom: 20rpx;
			.pictrue,::v-deep.pictrue image,::v-deep.pictrue .easy-loadimage,::v-deep.pictrue uni-image {
				width: 82rpx;
				height: 82rpx;
				margin: 0 auto;
			}
			.menu-txt {
				font-size: 24rpx;
				color: #454545;
				margin-top: 15rpx;
			}
			&.four {
				width: 25%;
				.pictrue {
					width: 90rpx;
					height: 90rpx;
				}
			}
		}
	}
</style>
