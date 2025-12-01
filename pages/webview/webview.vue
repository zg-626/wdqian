<template>
	<web-view class="web-view" :webview-styles="webviewStyles" :src="url"></web-view>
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
		ERP_REGISTER_URI
	} from '@/config/app';
	export default {
		data() {
			return {
				webviewStyles: {
					progress: {
						color: 'transparent'
					}
				},
				url: ''
			}
		},
		onLoad(options) {
			if (options.url) {
				let url = decodeURIComponent(options.url)
				this.setData({
					url: url
				})
			} else if (!options.do || !options.m) {
				uni.navigateBack({
					delta: 1
				})
			} else {
				this.setData({
					url: `${ERP_REGISTER_URI}?i=4&c=entry&do=${options.do}&m=${options.m}&adtag=${options?.adtag}&pid=${options?.pid}`
				})
			}

		},
		methods: {
			setData(obj) {
				let that = this;
				let keys = [];
				let val, data;
				Object.keys(obj).forEach(function(key) {
					keys = key.split('.');
					val = obj[key];
					data = that.$data;
					keys.forEach(function(key2, index) {
						if (index + 1 == keys.length) {
							that.$set(data, key2, val);
						} else {
							if (!data[key2]) {
								that.$set(data, key2, {});
							}
						}
						data = data[key2];
					})
				});
			}
		}
	}
</script>
