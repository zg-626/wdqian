<template>
    <view class="payBox">
        <!-- 添加顶部导航栏 -->
        <view class="header">

        </view>

        <view class="shop">
            <view class="shop-top">
                <view class="shop-icon">
                    <text class="iconfont icon-shop"></text>
                </view>
                <text>{{ shopName }}</text>
            </view>
            <!-- 添加轮播图容器，包含左右切换按钮 -->
            <view class="swiper-container">
                <!-- 左侧切换按钮 -->
                <view class="swiper-button prev" @click="prevQrcode" v-if="qrcodeDatas.length > 1">
                    <view class="iconfont icon-arrow-left">
                        <u-icon name="play-left" color="#ff8f1f" size="28"></u-icon>

                    </view>
                </view>

                <!-- 轮播图 -->
                <swiper class="swiper" @change="swiperChange" :current="currentSwiperIndex">
                    <swiper-item v-for="(item, index) in qrcodeDatas" :key="index">
                        <image :src="item.qrcodeUrl" mode="aspectFill"></image>
                    </swiper-item>
                </swiper>

                <!-- 右侧切换按钮 -->
                <view class="swiper-button next" @click="nextQrcode" v-if="qrcodeDatas.length > 1">
                    <view class="iconfont icon-arrow-right">
                        <u-icon name="play-right" color="#ff8f1f" size="28"></u-icon>
                    </view>
                </view>
            </view>

            <view class="shop-bottom">
                <view class="point-ratio">
                    <view class="ratio-icon">
                        <text class="iconfont icon-time"></text>
                    </view>
                    <text>积分比例</text>
                    <text class="ratio-value">{{ pointRatio }}</text>
                </view>
            </view>
        </view>
        <view class="btn" @click="goQrcodeManage">
            <text class="iconfont icon-qrcode"></text>
            <text>收款码管理</text>
        </view>
        <view class="btn" @click="saveQrcode">
            <text class="iconfont icon-download"></text>
            <text>保存图片</text>
        </view>

        <!-- 修改lime-painter组件，确保正确引用 -->
        <!-- #ifdef MP-WEIXIN || H5 -->
        <l-painter v-if="showPainter" :height="600" :pixelRatio="devicePixelRatio" @success="onPainterSuccess"
            @fail="onPainterFail" pathType="url" isCanvasToTempFilePath hidden>
            <l-painter-view css="width: 100%;  position: relative; padding-bottom:30px">
                <!-- 背景图 -->
                <l-painter-image :src="currentPosterData.backgroundImage"
                    css="width: 100%;  object-fit: contain;" />

                <!-- 优化二维码位置，使用固定位置而非transform -->
                <l-painter-image :src="currentPosterData.qrcodeUrl"
                    css="width: 32%; aspect-ratio: 1/1; position: absolute; left: 50%; top: 50%;transform: translate(-50%,-15%);" />


                <!-- 添加积分比例文本  bottom: 62px; -->
                <l-painter-text :text="`积分比例  ${pointRatio}`"
                css="position: absolute; width: 100%; text-align: center; left: 0px; bottom:0px; font-size: 24px; color: #333;background: rgba(255,255,255,1);" />
            </l-painter-view>
        </l-painter>
        <!-- #endif -->

        <!-- 添加预览图片 -->
        <!-- <image v-if="posterImage" :src="posterImage" mode="widthFix"
            style=" width: 100%; position: fixed; left: 0; top: 0; z-index: 999;height: 600px" @click="closePoster"></image> -->
    </view>
</template>
<script>
import { getQrcode, getQrcodeList, getStoreDetail } from '@/api/store';
// import { getStoreDetail } from '@/api/store';

export default {
    data() {
        return {
            id: 0,
            currentSwiperIndex: 0,
            qrcodeDatas: [],
            currentQrcode: '', // 当前选中的二维码
            posterImage: '', // 合成后的海报图片
            shopName: '重庆友伴同行网络科技有限公司',
            pointRatio: '3%',
            // lime-painter相关数据
            showPainter: false,
            currentPosterData: {
                backgroundImage: '',
                qrcodeUrl: ''
            },
            devicePixelRatio: 2 // 默认值
        }
    },
    onLoad(options) {
        this.id = options.mer_id || 0;
        // 获取设备像素比
        this.devicePixelRatio = uni.getSystemInfoSync().pixelRatio || 2;
        // 改为获取二维码列表
        // this.getQrcodeListFromApi();
        this.getStoreDetailFromApi();
    },
    onShow() {
        this.getQrcodeListFromApi();
    },
    methods: {
        getStoreDetailFromApi() {
            getStoreDetail(this.id).then(res => {
                this.shopName = res.data.mer_name
            })
        },
        // 添加返回方法
        goBack() {
            uni.navigateBack();
        },
        // 获取二维码列表
        getQrcodeListFromApi() {
            if (!this.id) return;

            uni.showLoading({
                title: '加载中...'
            });

            getQrcodeList(this.id).then(res => {
                if (res.status === 200 && res.data && res.data.length > 0) {
                    // 处理二维码列表数据，过滤掉status为0的项目
                    this.qrcodeDatas = res.data
                        .filter(item => item.status !== 0) // 过滤掉status为0的项目
                        .map(item => {
                            return {
                                qrcodeUrl: item.qrcode,
                                backgroundImage: item.pay_image || '/static/images/mabei.png',
                                ratio: item.commission_rate || 0, // 使用commission_rate作为积分比例
                                name: item.third_type || '默认二维码'
                            }
                        });

                    // 如果过滤后没有获取到二维码，则回退到获取单个二维码
                    if (this.qrcodeDatas.length === 0) {
                        this.getQrcodeFromApi();
                        return;
                    }

                    // 更新店铺名称（如果接口返回了店铺名称）
                    if (res.data[0].mer_name) {
                        this.shopName = res.data[0].mer_name;
                    }

                    // 设置初始二维码和积分比例
                    this.currentQrcode = this.qrcodeDatas[0].qrcodeUrl;
                    this.pointRatio = `${this.qrcodeDatas[0].ratio}%`;
                } else {
                    // 如果获取列表失败，回退到获取单个二维码
                    this.getQrcodeFromApi();
                }
            }).catch(err => {
                console.error('获取二维码列表失败', err);
                // 如果获取列表失败，回退到获取单个二维码
                this.getQrcodeFromApi();
            }).finally(() => {
                uni.hideLoading();
            });
        },

        // 从接口获取单个二维码（作为备用方案）
        getQrcodeFromApi() {
            if (!this.id) return;

            uni.showLoading({
                title: '加载中...'
            });

            getQrcode(this.id).then(res => {
                if (res.status === 200 && res.data) {
                    const qrcodeData = res.data;

                    // 更新店铺名称和积分比例
                    this.shopName = qrcodeData.mer_name;
                    this.pointRatio = `${qrcodeData.ratio}%`;

                    // 创建二维码数据数组
                    this.qrcodeDatas = [
                        {
                            qrcodeUrl: qrcodeData.qrcode,
                            backgroundImage: qrcodeData.pay_image || '/static/images/mabei.png'
                        }
                    ];

                    // 如果需要保留多张二维码的逻辑，可以添加默认的第二张
                    if (this.qrcodeDatas.length === 1) {
                        this.qrcodeDatas.push({
                            qrcodeUrl: this.qrcodeDatas[0].qrcodeUrl,
                            backgroundImage: this.qrcodeDatas[0].backgroundImage
                        });
                    }

                    // 更新当前二维码
                    this.currentQrcode = this.qrcodeDatas[0].qrcodeUrl;
                }
            }).catch(err => {
                console.error('获取二维码失败', err);
                uni.showToast({
                    title: '获取二维码失败',
                    icon: 'none'
                });
            }).finally(() => {
                uni.hideLoading();
            });
        },

        // 轮播图切换事件
        swiperChange(e) {
            this.currentSwiperIndex = e.detail.current;
            // 更新当前二维码
            const currentData = this.qrcodeDatas[this.currentSwiperIndex];
            this.currentQrcode = currentData.qrcodeUrl;

            // 更新积分比例
            if (currentData.ratio !== undefined) {
                this.pointRatio = `${currentData.ratio}%`;
            }
        },

        // 使用lime-painter生成海报
        generatePosterWithPainter() {
            // 获取当前背景图和二维码
            const currentData = this.qrcodeDatas[this.currentSwiperIndex];

            // 添加资源检查
            if (!currentData || !currentData.qrcodeUrl || !currentData.backgroundImage) {
                uni.hideLoading();
                uni.showToast({
                    title: '图片资源不存在',
                    icon: 'none'
                });
                return;
            }

            // 设置当前海报数据
            this.currentPosterData = {
                backgroundImage: currentData.backgroundImage,
                qrcodeUrl: currentData.qrcodeUrl
            };

            // 显示painter组件触发绘制
            this.showPainter = true;
        },

        // lime-painter绘制成功回调
        onPainterSuccess(path) {
            // 隐藏painter组件
            this.showPainter = false;
            this.posterImage = path;
            uni.hideLoading();

            // 显示保存提示
            uni.showModal({
                title: '提示',
                content: '海报生成成功，是否保存到相册？',
                confirmText: '保存',
                success: (res) => {
                    if (res.confirm) {
                        this.saveImageToAlbum(path);
                    }
                }
            });
        },

        // lime-painter绘制失败回调
        onPainterFail(error) {
            console.error('生成海报失败', error);
            this.showPainter = false;
            uni.hideLoading();
            uni.showToast({
                title: '生成海报失败',
                icon: 'none'
            });
        },

        // 保存图片到相册
        saveImageToAlbum(filePath) {
            // 小程序环境下，需要先获取授权
            uni.getSetting({
                success: (res) => {
                    if (!res.authSetting['scope.writePhotosAlbum']) {
                        uni.authorize({
                            scope: 'scope.writePhotosAlbum',
                            success: () => {
                                this.doSaveImage(filePath);
                            },
                            fail: () => {
                                uni.hideLoading();
                                uni.showModal({
                                    title: '提示',
                                    content: '请授权保存图片到相册',
                                    confirmText: '去设置',
                                    success: (res) => {
                                        if (res.confirm) {
                                            uni.openSetting();
                                        }
                                    }
                                });
                            }
                        });
                    } else {
                        this.doSaveImage(filePath);
                    }
                }
            });
        },

        // 执行保存图片操作
        doSaveImage(filePath) {
            uni.saveImageToPhotosAlbum({
                filePath: filePath,
                success: () => {
                    uni.hideLoading();
                    uni.showToast({
                        title: '图片已保存到相册',
                        icon: 'success'
                    });

                    // 清理本地缓存
                    this.clearLocalCache();
                },
                fail: (err) => {
                    console.error('保存图片失败', err);
                    uni.hideLoading();
                    uni.showToast({
                        title: '保存图片失败',
                        icon: 'none'
                    });
                }
            });
        },

        // 清理本地缓存的方法
        clearLocalCache() {
            // #ifdef MP-WEIXIN
            try {
                wx.getSavedFileList({
                    success: (res) => {
                        if (res.fileList && res.fileList.length > 0) {
                            res.fileList.forEach((file) => {
                                wx.removeSavedFile({
                                    filePath: file.filePath
                                });
                            });
                        }
                    }
                });
            } catch (error) {
                console.error('清理缓存失败', error);
            }
            // #endif
        },

        // 关闭海报预览
        closePoster() {
            this.posterImage = '';
        },

        // 保存图片 - 只使用lime-painter
        saveQrcode() {
            uni.showLoading({
                title: '图片生成中...',
                mask: true
            });

            // #ifdef MP-WEIXIN || H5
            this.generatePosterWithPainter();
            // #endif

            // #ifndef MP-WEIXIN || H5
            // 在不支持lime-painter的平台上使用替代方案
            uni.hideLoading();
            uni.showToast({
                title: '当前平台不支持保存图片',
                icon: 'none'
            });
            // #endif
        },
        goQrcodeManage() {
            // uni.showToast({
            //     title: '功能暂未开放',
            //     icon: 'none',
            //     mask: true
            // })
            uni.navigateTo({
                url: `/pages/payment/QrcodeList?mer_id=${this.id}`
            })
        },
        // 切换到上一张二维码
        prevQrcode() {
            if (this.qrcodeDatas.length <= 1) return;

            let newIndex = this.currentSwiperIndex - 1;
            if (newIndex < 0) {
                newIndex = this.qrcodeDatas.length - 1;
            }

            this.currentSwiperIndex = newIndex;
            this.updateCurrentQrcode();
        },

        // 切换到下一张二维码
        nextQrcode() {
            if (this.qrcodeDatas.length <= 1) return;

            let newIndex = this.currentSwiperIndex + 1;
            if (newIndex >= this.qrcodeDatas.length) {
                newIndex = 0;
            }

            this.currentSwiperIndex = newIndex;
            this.updateCurrentQrcode();
        },

        // 更新当前二维码信息
        updateCurrentQrcode() {
            const currentData = this.qrcodeDatas[this.currentSwiperIndex];
            this.currentQrcode = currentData.qrcodeUrl;

            // 更新积分比例
            if (currentData.ratio !== undefined) {
                this.pointRatio = `${currentData.ratio}%`;
            }
        },

        // 修改轮播图切换事件
        swiperChange(e) {
            this.currentSwiperIndex = e.detail.current;
            this.updateCurrentQrcode();
        },

    },


}
</script>
<style lang="scss" scoped>
.payBox {
    background-color: #ff8f1f;
    width: 100%;
    height: 100vh;
    padding: 0 30rpx 30rpx;

    // 添加顶部导航栏样式
    .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 100rpx;
        padding: 20rpx 0;
    }

    .shop {
        background-color: #ffffff;
        width: 100%;
        border-radius: 30rpx;
        padding: 20rpx 0;
        margin-top: 20rpx;

        .shop-top {
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 32rpx;
            padding: 20rpx 30rpx;
            border-bottom: 1rpx solid #dbdbdb;

            .shop-icon {
                margin-right: 10rpx;

                .iconfont {
                    font-size: 40rpx;
                    color: #333;
                }
            }
        }
    }

    .swiper {
        width: 100%;
        margin-top: 30rpx;
        height: 350rpx;

        swiper-item {
            display: flex;
            justify-content: center;

            image {
                width: 300rpx;
                height: 300rpx;
            }
        }
    }

    .shop-bottom {
        font-size: 36rpx;
        margin-top: 20rpx;
        border-top: 1rpx solid #dbdbdb;
        padding: 20rpx 30rpx;

        .point-ratio {
            display: flex;
            align-items: center;

            .ratio-icon {
                width: 40rpx;
                height: 40rpx;
                background-color: #f5f5f5;
                border-radius: 50%;
                display: flex;
                justify-content: center;
                align-items: center;
                margin-right: 20rpx;

                .iconfont {
                    font-size: 24rpx;
                    color: #999;
                }
            }

            .ratio-value {
                margin-left: auto;
                font-weight: bold;
            }
        }
    }

    .btn {
        width: 100%;
        height: 100rpx;
        line-height: 100rpx;
        margin-top: 20rpx;
        background-color: #ffffff;
        border-radius: 30rpx;
        text-align: center;
        font-size: 38rpx;
        display: flex;
        align-items: center;
        justify-content: center;

        .iconfont {
            font-size: 40rpx;
            margin-right: 20rpx;
        }
    }
}

.swiper-container {
    position: relative;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.swiper {
    width: 70%;
    /* 调整宽度，为按钮留出空间 */
    margin-top: 30rpx;
    height: 350rpx;

    swiper-item {
        display: flex;
        justify-content: center;

        image {
            width: 300rpx;
            height: 300rpx;
        }
    }
}

.swiper-button {
    width: 60rpx;
    height: 60rpx;
    background-color: rgba(255, 255, 255, 0.8);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
}

.swiper-button.prev {
    left: 30rpx;
}

.swiper-button.next {
    right: 30rpx;
}

.swiper-button .iconfont {
    font-size: 30rpx;
    color: #333;

}
</style>