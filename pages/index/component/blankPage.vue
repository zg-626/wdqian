<template>
	<view class="blankPage" :style="'height:'+ heightConfig +'rpx;'" v-if="heightConfig>0">
		<view class="bankCon" :style="'background-color:'+ bgColor +';height:'+ heightConfig +'rpx;'"></view>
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
		name: 'blankPage',
		props: {
			dataConfig: {
				type: Object,
				default: () => {}
			}
		},
		data() {
			return {
				bgColor:this.dataConfig.bgColor.color[0].item,
				heightConfig:this.dataConfig.heightConfig.val*2
			};
		},
		created() {},
		methods: {
			
		}
	}
</script>
<style lang="scss">
	.blankPage{
		.bankCon{
			width: 100%;
		}
	} 
</style>
