<template>
  <!-- #ifdef H5 -->
  <view
    class="header"
    :style="'background:  ' + bgColor + ' ;margin-top:' + mbConfig + 'rpx;'"
  >
    <view
      class="serch-wrapper acea-row row-between-wrapper"
      :style="'padding-left:' + prConfig + 'rpx;'"
    >
      <view v-if="logoConfig" class="logo skeleton-rect">
        <image :src="logoConfig" mode=""></image>
      </view>
      <view class="dw">
        {{ cityName }}
      </view>
	  
      <navigator
        :url="
          merId
            ? '/pages/store/list/index?mer_id=' + merId
            : '/pages/columnGoods/goods_search/index'
        "
        :class="logoConfig ? 'input' : 'uninput'"
        class="skeleton-rect box"
        hover-class="none"
        :style="'border-radius:' + boxStyle + 'rpx;text-align:' + txtStyle"
      >
        <text class="iconfont icon-xiazai5"></text>
        搜索商品
      </navigator>
      <navigator
        class="btn skeleton-rect"
        url="/pages/chat/customer_list/index?type=0"
        hover-class="none"
      >
        <view class="iconfont icon-xiaoxi" :style="'color:' + iconColor"></view>
        <text class="iconnum" v-if="userInfo.total_unread">{{
          userInfo.total_unread
        }}</text>
      </navigator>
    </view>
  </view>
  <!-- #endif -->
  <!-- #ifdef MP || APP-PLUS -->
  <view>
    <view
      class="mp-header"
      :style="'background: ' + bgColor + ' ;margin-top:' + mbConfig + 'rpx;'"
    >
      <view
        class="sys-head skeleton-rect"
        :style="{ height: statusBarHeight }"
      ></view>
      <view class="serch-box skeleton-rect" style="height: 43px">
        <view
          class="serch-wrapper flex"
          :style="'padding-left:' + prConfig + 'rpx;'"
        >
          <!-- <view v-if="logoConfig" class="logo skeleton-rect"
            ><image :src="logoConfig" mode=""></image
          ></view> -->
        <navigator
          url="/pages/users/user_address_list/index"
          open-type="navigate"
          hover-class="navigator-hover"
        >
        <view class="dw" >
			<text> {{ cityName || '暂无定位' }}</text>
			<u-icon name="arrow-down-fill" color="#fff"></u-icon>
          </view>
        </navigator>
       
          <navigator
            :url="
              merId
                ? '/pages/store/list/index?mer_id=' + merId
                : '/pages/columnGoods/goods_search/index'
            "
            :class="logoConfig ? 'input' : 'uninput'"
            hover-class="none"
            class="skeleton-rect box"
            :style="'border-radius:' + boxStyle + 'rpx;text-align:' + txtStyle"
          >
            <text class="iconfont icon-xiazai5"></text>
            搜索商品
          </navigator>
        </view>
      </view>
    </view>
    <view :style="'height:' + marTop + 'px;'"></view>
  </view>
  <!-- #endif -->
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
let statusBarHeight = uni.getSystemInfoSync().statusBarHeight * 2 + "rpx";
import { getGeocoder } from "@/api/store.js";
export default {
  name: "headerSerch",
  props: {
    dataConfig: {
      type: Object,
      default: () => {},
    },
    userInfo: {
      type: Object,
      default: () => {},
    },
    merId: {
      type: String || Number,
      default: "",
    },
  },
  data() {
    return {
      statusBarHeight: statusBarHeight,
      marTop: 0,
      searchH: 0,
      bgColor: this.dataConfig.bgColor && this.dataConfig.bgColor.color[0].item,
      iconColor:
        this.dataConfig.iconColor && this.dataConfig.iconColor.color[0].item,
      boxStyle: this.dataConfig.boxStyle.type ? "0" : "32",
      logoConfig: this.dataConfig.logoConfig.url,
      mbConfig: this.dataConfig.mbConfig.val * 2,
      prConfig: this.dataConfig.prConfig.val * 2,
      txtStyle: this.dataConfig.txtStyle.type ? "center" : "xleft",
      cityName: "",
    };
  },
  mounted() {
    let that = this;
    // #ifdef H5
    // 获取H5 搜索框高度
    setTimeout(() => {
      let appSearchH = uni.createSelectorQuery().select(".serch-wrapper");
      appSearchH
        .boundingClientRect(function (data) {
          that.searchH = data.height;
        })
        .exec();
    }, 800);
    // #endif
    // #ifdef MP || APP-PLUS
    setTimeout(() => {
      // 获取小程序头部高度
      let info = uni.createSelectorQuery().in(this).select(".mp-header");
      info
        .boundingClientRect(function (data) {
          that.marTop = data.height;
        })
        .exec();
    }, 300);
    // #endif
	this.selfLocation();
  },
  methods: {
    //获取位置
    selfLocation() {
      let self = this;
      
      // 先检查用户是否授权了位置信息
      uni.getSetting({
        success: (res) => {
          // 如果未授权
          if (!res.authSetting['scope.userLocation']) {
            // 显示授权提示
            uni.showModal({
              title: '位置授权',
              content: '需要获取您的位置信息，请允许授权',
              success: (modalRes) => {
                if (modalRes.confirm) {
                  // 用户点击确定，打开授权设置页面
                  uni.openSetting({
                    success: (settingRes) => {
                      if (settingRes.authSetting['scope.userLocation']) {
                        // 用户在设置页允许了授权
                        this.getLocationInfo();
                      } else {
                        // 用户在设置页仍然拒绝授权
                        this.cityName = '定位未授权';
                      }
                    }
                  });
                } else {
                  // 用户点击取消
                  this.cityName = '定位未授权';
                }
              }
            });
          } else {
            // 已授权，直接获取位置
            this.getLocationInfo();
          }
        },
        fail: (err) => {
          console.error('获取设置失败', err);
          this.cityName = '定位失败';
        }
      });
    },
    
    // 新增方法：获取位置信息
    getLocationInfo() {
      uni.getLocation({
        type: "gcj02",
        success: (res) => {
          let latitude, longitude;
          latitude = res.latitude.toString();
          longitude = res.longitude.toString();
          this.latitude = res.latitude;
          this.longitude = res.longitude;
          
          getGeocoder({
            lat: latitude,
            long: longitude,
          })
            .then((res) => {
              const data = res.data;
              this.cityName = data.address_component.city;
            })
            .catch((e) => {
              uni.hideLoading();
              uni.showToast({
                title: "定位失败，请手动输入地址",
                icon: "none",
                duration: 1000,
              });
              this.cityName = '定位失败';
            });
        },
        fail: (res) => {
          uni.hideLoading();
          console.error('获取位置失败', res);
          
          // 判断是否是权限问题
          if (res.errMsg.indexOf('auth denied') > -1) {
            this.cityName = '位置未授权';
            uni.showToast({
              title: "请在设置中开启位置权限",
              icon: "none",
              duration: 2000,
            });
          } else {
            this.cityName = '定位失败';
            uni.showToast({
              title: res.errMsg,
              icon: "none",
              duration: 1000,
            });
          }
        }
      });
    }
  },
};
</script>

<style lang="scss" scoped>
.header {
  width: 100%;
  background: #01d47b!important;
  .btn {
    position: relative;
    margin-left: 30rpx;
    .iconfont {
      font-size: 45rpx;
    }
  }
  .iconnum {
    min-width: 6px;
    color: #fff;
    background: #01d47b;
    border-radius: 15rpx;
    position: absolute;
    right: -10rpx;
    top: -10rpx;
    font-size: 10px;
    padding: 0 4px;
  }
  .serch-wrapper {
    display: flex;
    align-items: center;
    padding: 20rpx 30rpx 20rpx 30rpx;
    .box {
      flex: 1;
    }
    .dw {
      width: 150rpx;
      height: 46rpx;
      margin-right: 20rpx;
	    display: flex;
      justify-content: space-between;
    }
    image {
      width: 118rpx;
      height: 42rpx;
    }
    .input,
    .uninput {
      line-height: 64rpx;
      padding: 0 0 0 30rpx;
      background: rgba(237, 237, 237, 1);
      border: 1px solid rgba(241, 241, 241, 1);
      color: #bbbbbb;
      font-size: 28rpx;
      .iconfont {
        margin-right: 20rpx;
      }
    }
  }
}
/* #ifdef MP || APP-PLUS */
.mp-header {
  z-index: 999;
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  /* #ifdef H5 */
  padding-bottom: 20rpx;
  /* #endif */
  background-color: #01d47b !important;
  .serch-wrapper {
    height: 100%;
    align-items: center;
    padding: 0 50rpx 0 53rpx;
    image {
      width: 118rpx;
      height: 42rpx;
      margin-right: 30rpx;
    }
	.dw{
		// width: 150rpx;
		height: 40rpx;
		margin-right: 20rpx;
		display: flex;
		color: #fff;
		// justify-self: start;
		// align-content: space-between;
    	justify-content: space-between;
      text{
        margin-right: 10rpx;
      }
	}
    .input,
    .uninput {
      display: flex;
      align-items: center;
      /* #ifndef APP-PLUS */
      width: 305rpx;
      /* #endif */
      /* #ifdef APP-PLUS */
      flex: 1;
      width: 500rpx;
      /* #endif */
      height: 58rpx;
      padding: 0 0 0 30rpx;
      background: rgba(247, 247, 247, 1);
      border: 1px solid rgba(241, 241, 241, 1);
      border-radius: 29rpx;
      color: #bbbbbb;
      font-size: 28rpx;
      .iconfont {
        margin-right: 20rpx;
      }
    }
    .uninput {
      /* #ifdef MP */
      min-width: 354rpx;
      max-width: 480rpx;
      /* #endif*/
    }
  }
}
/* #endif */
</style>
