<template>
	<view v-if="shareInfoStatus" class="poster-first">
	    <view class="mask-share">
			<image :src="`${domain}/static/images/share-info.png`" @click="shareInfoClose" @touchmove.stop.prevent="false"></image>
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
import { HTTP_REQUEST_URL } from '@/config/app';
export default {
	props: {
	 shareInfoStatus: {
			type: Boolean,
			default:false,
		}
	},
  data: function() {
    return {
			domain: HTTP_REQUEST_URL,
		};
  },
  mounted: function() {},
  methods: {
    shareInfoClose: function() {
      this.$emit("setShareInfoStatus");
    }
  }
};

</script>

<style scoped lang="scss">
	.poster-first {
	  overscroll-behavior: contain;
	}
	.mask-share {
	  position: fixed;
	  top: 0;
	  left: 0;
	  right: 0;
	  bottom: 0;
	  z-index: 99;
	}
	.mask-share image {
	  width: 100%;
	  height:100%;
	}
</style>
