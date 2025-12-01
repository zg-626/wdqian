<template>
    <view class="container">
        <view class="head" :style="{ 'background-image': `url(${domain}/static/img/wd_topbg@2x.png)` }"></view>
        <view class="content">
            <view class="shopBox">
            <view class="content_message_title">
                <view class="name">{{ store.mer_name }}</view>
                <view class="type">仅可到店消费</view>
            </view>
            <view class="score">
                <view class="star">
                   
                    <view :style="{
                        width: `${(store.score / 5 * 100).toFixed(2)}%`,
                        backgroundImage: `url(${domain}/static/diy/score1${keyColor}.png)`
                    }"></view>
                </view>
                <view>{{ store.score.toFixed(1) }} </view>
            </view>
            <view class="mer_img">
                <img :src="store.mini_banner" alt="" @click="previewImage(store.mini_banner)">
            </view>
            <navigator  :url="`/pages/store/qualifications/index?mer_id=${store.mer_id}&uid=${this.uid}&storeName=${store.mer_name}`" class="section wrap">
				<view class="name">店铺资质信息</view>
				<view><text class="iconfont">&#xe743;</text></view>
			</navigator>	
            <view class="info">
                <view class="left">
                    <view class="state">
                        <img src="/static/images/ic_yyz@2x.png" alt="">
                        <text v-if="store.status == 1">营业中</text>
                        <text v-else>休息中</text>
                    </view>
                    <view class="address">{{ store.mer_address }}</view>
                </view>
                <view class="right">
                    <view class="phone" @click="call()">
                        <!-- {{ store.service_phone }} -->
                        <img src="/static/images/ic_bddh@2x.png" alt="">
                    </view>
                </view>
            </view>
        </view>

            <view class="pay" v-if="store.status == 1 && store.sub_mchid">
                <view class="left">
                    <view class="title">
                        <img src="/static/images/ic_md@2x.png" alt="">
                        <text>快捷买单</text>
                    </view>
                    <view class="text">手机买单更便捷</view>
                </view>
                <view class="right">
                    <view class="btn" @click="toPay()">买单</view>
                </view>
            </view>
        </view>
    </view>
</template>
<script>
import { getStoreDetail } from '@/api/store';
import { HTTP_REQUEST_URL } from '@/config/app';
import { configMap } from '@/utils/index';
import { computed } from 'vue';
import { mapGetters } from 'vuex';
import store from '../../../store';
export default {
    // computed: configMap({ hide_mer_status: 0, recommend_switch: 0, beian_sn: '', share_title: '', site_name: '', hot_ranking_switch: 0, navigation: {} },
    // mapGetters(['isLogin', 'uid', 'keyColor'])),
    data() {
        return {
            domain: HTTP_REQUEST_URL,
            id: 0,
            store: {}
        }
    },
    onLoad(options) {
        this.id = options.id
        // console.log(options.mer_id);

        console.log(options);

    },
    mounted() {
        this.getStore()
    },
    computed: {
        ...configMap({
            margin_ico_switch: 0,
            margin_ico: '',
            mer_location: 0,
            store_street_theme: 1,
            hide_mer_status: '',
        }, mapGetters(['viewColor', 'keyColor','uid'])),
    },
    methods: {
          // 添加图片预览方法
    previewImage(url) {
        if (!url) return;
        
        uni.previewImage({
            urls: [url], // 需要预览的图片链接列表
            current: url, // 当前显示图片的链接
            indicator: 'default',
            loop: false,
            success: function() {
                // console.log('图片预览成功');
            },
            fail: function(err) {
                // console.error('图片预览失败', err);
            }
        });
    },
        getStore() {
            getStoreDetail(this.id).then(res => {
                this.store = res.data;
                // console.log(res.data);
            })
        },
        call: function () {
            let that = this;
            // console.log(that.store.service_phone);

            if (that.store.service_phone) {
                uni.showModal({
                    title: '提示',
                    content: '确定拨打商家电话:' + that.store.service_phone + '吗？',
                    success: function (res) {
                        if (res.confirm) {
                            uni.makePhoneCall({
                                phoneNumber: that.store.service_phone,
                            });
                        }
                    }
                })
            } else {
                return that.$util.Tips({
                    title: '该商家暂无填联系电话'
                })
            }
        },
        toPay() {
            let id = this.id;
            console.log(id);
            uni.navigateTo({
                url: `/pages/store/life/lifePay?id=${id}`
            })
        }
    }
}
</script>
<style scoped lang="scss">
.container {
    padding: 10rpx 20rpx;
    height: 100vh;
    .section{
        height: 100rpx;
        line-height: 100rpx;
        display: flex;
        justify-content: space-between;
        border-top: 2rpx solid #e5ebeb;
    }
    .head {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 300rpx;
        background-size: 100% 100%;
        z-index: 1;
    }
    .shopBox {
        background-color: #fff;
        padding: 20rpx 20rpx;
        border-radius: 20rpx;
    }
    .content {
        
        // background-color: white;
       
        position: absolute;
        top: 80rpx;
        z-index: 2;
        width: calc(100% - 40rpx);

        .content_message_title {
            // padding: 0 20rpx;
            display: flex;
            justify-content: space-between;

            .name {
                font-size: 30rpx;
            }

            .type {
                padding: 5rpx;
                font-size: 24rpx;
                background-color: #fff0ed;
                border: 2rpx solid #f43b3b;
                color: #f43b3b;
            }
        }

        .score {
            display: flex;
            align-items: center;
            margin-top: 17rpx;
            font-weight: 500;
            font-size: 24rpx;
            line-height: 1;
            margin: 10rpx;

            // color: #FFFFFF;
            .star {
                position: relative;
                width: 111rpx;
                height: 19rpx;
                margin-right: 10rpx;
                background: url(../../columnGoods/images/star.png) left top/100% 100% no-repeat;
                overflow: hidden;

                view {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: url(../../columnGoods/images/star_active.png) left top/111rpx 19rpx no-repeat;

                    &.star_purple {
                        background: url(../../columnGoods/images/star_active_purple.png) left top/111rpx 19rpx no-repeat;
                    }
                }
            }
        }

        .mer_img {
            margin: 10rpx;

            img {
                width: 200rpx;
                height: 160rpx;
                border-radius: 20rpx;
            }
        }

        .info {
            display: flex;
            justify-content: space-between;
            padding: 20rpx 0;
            margin: 10rpx 0;
            border-bottom: 2rpx solid #e5ebeb;
            border-top: 2rpx solid #e5ebeb;

            .left {
                font-size: 28rpx;

                .state {
                    color: #00d47b;

                    img {
                        width: 25rpx;
                        height: 25rpx;
                        margin-right: 10rpx;
                    }
                }

                .address {
                    // color: #999;
                    font-size: 28rpx;
                    // width: calc(100% - 80rpx);
                }
            }

            .right {
                width: 80rpx;
                height: 100rpx;

                img {
                    width: 80rpx;
                    height: 100rpx;
                }
            }
        }
    }

    .pay {
        margin-top: 20rpx;
        background-color: white;
        padding: 20rpx;
        border-radius: 20rpx;
        display: flex;
        justify-content: space-between;
        align-items: center;

        .left {
            .title {
                font-size: 28rpx;
                color: #333;

                img {
                    width: 30rpx;
                    height: 30rpx;
                    margin-right: 20rpx;
                }
            }

            .text {
                color: #ccc;
            }
        }

        .right {
            .btn {
                width: 150rpx;
                height: 60rpx;
                background-color: #e6fbf2;
                color: #11aa7c;
                text-align: center;
                line-height: 60rpx;
                border-radius: 30rpx;
            }
        }
    }
}
</style>