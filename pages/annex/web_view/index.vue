<!--
 * @Author: 菠萝吹雪吹大雪 485209303@qq.com
 * @Date: 2025-04-25 19:42:43
 * @LastEditors: 菠萝吹雪吹大雪 485209303@qq.com
 * @LastEditTime: 2025-05-20 16:34:03
 * @FilePath: \我店4.0\我店4.0\pages\annex\web_view\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
	<web-view class="web-view"  @message="onMessage" :webview-styles="webviewStyles" :src="url" :style="{width: windowW + 'px', height: windowH + 'px'}"></web-view>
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
				windowH: 0,
				windowW: 0,
				webviewStyles: {
					progress: {
						color: 'transparent'
					}
				},
				url: ''
			}
		},
		onLoad(option) {
			this.url = decodeURIComponent(option.url);
			try {
				const res = uni.getSystemInfoSync();
				this.windowW = res.windowWidth;
				this.windowH = res.windowHeight;
			} catch (e) {
				// error
			}
		},
		methods: {
			onMessage(e) {
				console.log(e);
				const {config} = e.detail.data[0]
				console.log(config,'config');
				wx.requestPayment({
					provider: 'wxpay',
					timeStamp: String(config.time_stamp),
					nonceStr: config.nonce_str,
					package: config.package,
					signType: config.signType,
					paySign: config.pay_sign,
					success: function (res) {
						console.log('支付成功：', res);
						uni.showToast({
							title: '支付成功',
							icon: 'success'
						});
						// setTimeout(() => {
						//     uni.redirectTo({
						//         url: `/pages/store/life/merchant?id=${currentId}`
						//     })
						// }, 1000)
					},
					fail: function (err) {
						console.error('支付失败：', err);
						if (err.errMsg && (err.errMsg.indexOf('cancel') > -1 || err.errMsg.indexOf('用户取消') > -1)) {
							uni.showToast({
								title: '您已取消支付',
								icon: 'none'
							});
						} else {
							uni.showToast({
								title: '支付失败',
								icon: 'none'
							});
						}
						// setTimeout(() => {
						//     uni.redirectTo({
						//         url: `/pages/store/life/merchant?id=${currentId}`
						//     })
						// }, 2000);
					}
				});
			}
		}
	}
</script>
