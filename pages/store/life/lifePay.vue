<template>
    <view class="container">
        <!-- 顶部店铺信息 -->
        <view class="store-info">
            <image class="store-image" :src="store.mer_avatar" mode="aspectFill"></image>
            <view class="store-text">
                <text class="store-name">{{ store.mer_name }}</text>
                <text class="reward">积分奖励 {{ store.commission_rate }} %</text>
            </view>
        </view>
        <view class="friendBox">
            <text>金额</text>
            <text class="tofied" @click="tofied()">替好友下单</text>
        </view>

        <!-- 金额输入 -->
        <view class="amount-section">
            <view class='input'>
                <text>￥</text>
                <input placeholder="请输入金额" type='digit' placeholder-class='placeholder' v-model="amount"
                    @input="handleAmountChange"></input>
            </view>
        </view>

        <!-- 支付方式选择 -->
        <!-- <view class="payment-method">
            <text class="payment-label">支付方式：</text>
            <radio-group v-model="pay_type" class="radio-group">
                <label class="radio-label">
                    <radio value="routine"></radio>
                    <text>微信支付</text>
                </label>
                <label class="radio-label">
                    <radio value="weixinQr"></radio>
                    <text>二维码支付</text>
                </label>
            </radio-group>
        </view> -->

        <!-- 抵用券信息 -->
        <!-- 抵用券信息 -->
        <view class="coupon-info">
            <view v-if="parseFloat(userinfo.coupon_amount) > 0">
                <view v-if="!user_deduction">
                    <text>当前可抵扣金额 {{ userinfo.coupon_amount }}</text>
                </view>
                <view v-else class="deduction-input-area">
                    <text>抵扣金额：</text>
                    <input type="digit" v-model="use_amount" class="deduction-input" placeholder="请输入抵扣金额"
                        @input="handleDeductionChange" />
                    <text>还需支付：<text class="pColor">{{ finalPayAmount }}元</text></text>
                </view>
            </view>
            <text v-else class="coupon-label">暂无抵用券</text>
            <view v-if="parseFloat(userinfo.coupon_amount) > 0" class="checkbox integral_checked"
                @click="changeDeduction">
                <view class="iconfont icon-weixuanzhong" v-if="!user_deduction"></view>
                <view class='iconfont icon-xuanzhong1' v-else></view>
            </view>
        </view>


        <!-- 支付按钮 -->
        <button class="pay-button" type="primary" @click="goPay" :disabled="isPayButtonDisabled">
            {{ isPayButtonDisabled ? '处理中...' : '去支付' }}
        </button>

        <!-- 切换商家账户登录 -->
        <!-- <view class="switch-account" @click="switchAccount">
            切换商家账户登录
        </view> -->
    </view>
</template>

<script>
import { toLogin } from '@/libs/login.js';
import { getStoreDetail } from '@/api/store';
import { createPay, userDeduction } from '@/api/order';
import { getUserInfo } from '@/api/user';
import { configMap } from '@/utils';
import { mapGetters } from 'vuex';
export default {

    data() {
        return {
            amount: '',
            id: 0,
            store: {},
            pay_type: 'routine', // 默认支付方式为微信支付,
            mer_id: null,
            userinfo: {},
            user_deduction: false,
            is_pay: null,
            use_amount: 0,
            target: '', // 新增：存储target参数
            pvRatio: '', // 新增：存储pvRatio参数
            isPayButtonDisabled: false,
            use_amount: 0, // 修改为用户输入的抵扣金额
            isDeductionValid: true, // 新增：标记抵扣金额是否有效
        }
    },
    computed: {
        ...configMap({ hide_mer_status: 1, recommend_switch: 0, navigation: {} }),
        ...mapGetters(['isLogin', 'viewColor']),

        // 计算最终支付金额
        finalPayAmount() {
            if (!this.amount || isNaN(parseFloat(this.amount))) {
                return '0.00';
            }

            if (!this.user_deduction || !this.use_amount || isNaN(parseFloat(this.use_amount))) {
                return this.amount;
            }

            // 计算剩余支付金额，确保不小于0
            const remainAmount = Math.max(0, parseFloat(this.amount) - parseFloat(this.use_amount));
            return remainAmount.toFixed(2);
        }
    },
    onLoad(options) {
        if (options.hasOwnProperty('q') && options.q) {
            console.log('初始编码', options.q);

            const url = decodeURIComponent(options.q)
            console.log('第一次解码', url);
            let optionsUrl = decodeURIComponent(url)
            console.log('第二次解码', optionsUrl);

            // 解析URL参数的通用函数
            function parseUrlParams(url) {
                const params = {};
                const queryString = url.split('?')[1];
                if (queryString) {
                    const paramPairs = queryString.split('&');
                    for (let i = 0; i < paramPairs.length; i++) {
                        const pair = paramPairs[i].split('=');
                        params[pair[0]] = pair[1] || '';
                    }
                }
                return params;
            }

            // 使用通用函数解析所有参数
            const params = parseUrlParams(optionsUrl);
            console.log('解析的所有参数', params);

            // 获取各个参数
            this.id = params.shopId;
            this.target = params.target;
            this.pvRatio = params.pvRatio;
            this.getUserInfo()
            // console.log('shopId', this.id);
            // console.log('target', this.target);
            // console.log('pvRatio', this.pvRatio);

            // 如果需要在data中使用这些参数，需要在data中定义对应的属性
            // 其余逻辑保持不变
        } else {
            console.log(options);
            this.id = options.id;
            this.getUserInfo()
        }
        if (this.isLogin != true) {
            setTimeout(() => {
                toLogin()
            }, 300);
        }
        console.log(this.isLogin, '是否登录');

    },
    mounted() {
        this.getStore();

    },
    methods: {
        // 处理抵扣金额变化
        handleDeductionChange() {
            // 确保抵扣金额不超过可用抵扣金额
            this.isDeductionValid = true; // 默认为有效
            if (parseFloat(this.use_amount) > parseFloat(this.userinfo.coupon_amount)) {
                this.use_amount = this.userinfo.coupon_amount;
                uni.showToast({
                    title: '抵扣金额不能超过可用抵扣金额',
                    icon: 'none'
                });
                this.isDeductionValid = false; // 标记为无效
                return; // 直接返回，不继续处理
            }

            // 确保抵扣金额不超过订单金额
            if (parseFloat(this.use_amount) > parseFloat(this.amount)) {
                this.use_amount = this.amount;
                uni.showToast({
                    title: '抵扣金额不能超过订单金额',
                    icon: 'none'
                });
                this.isDeductionValid = false; // 标记为无效
                return; // 直接返回，不继续处理
            }

            // 确保抵扣金额不为负数
            if (parseFloat(this.use_amount) < 0) {
                this.use_amount = 0;
                this.isDeductionValid = false; // 标记为无效
                return; // 直接返回，不继续处理
            }

            // 更新is_pay值，用于支付接口
            this.is_pay = this.finalPayAmount;
        },
        handleAmountChange() {
            if (this.user_deduction) {
                this.getConfirm();
            }
        },
        changeDeduction: function (e) {
            this.user_deduction = !this.user_deduction;

            if (this.user_deduction) {
                // 默认使用全部可用抵扣金额，但不超过订单金额
                if (parseFloat(this.userinfo.coupon_amount) > parseFloat(this.amount)) {
                    this.use_amount = this.amount;
                } else {
                    this.use_amount = this.userinfo.coupon_amount;
                }
                this.is_pay = this.finalPayAmount;
            } else {
                this.use_amount = 0;
                this.is_pay = this.amount;
            }
        },


        getQueryString(url, name) {
            let arr = url.split('?');
            let arr2 = arr[1].split("&");
            for (let i = 0; i < arr2.length; i++) {
                let arr3 = arr2[i].split("=");
                if (arr3[0] == name) {
                    return arr3[1];
                };
            };
        },

        getConfirm() {
            let params = {
                user_deduction: this.user_deduction,
                money: this.amount,
                use_integral: false
            }
            userDeduction(params).then(res => {
                console.log(res);
                this.is_pay = res.data.finalAmount
                this.use_amount = res.data.use_deduction
            }).catch(err => {
                console.log(err);
                uni.showToast({
                    title: '金额不能为空',
                    icon: 'none'
                });
                this.user_deduction = false
            })
        },
        getUserInfo() {
            console.log('获取用户信息', this.id);

            getUserInfo().then(res => {
                // this.mer_id = res.data.id
                this.userinfo = res.data
                console.log(this.userinfo);


            })
        },
        tofied() {
            let id = this.id
            // 获取佣金比例，优先使用pvRatio，如果不存在则使用store.commission_rate
            let ratio = this.pvRatio || this.store.commission_rate
            uni.navigateTo({
                url: `/pages/store/life/friend?id=${id}&pvRatio=${ratio}`
            })
        },
        getStore() {
            getStoreDetail(this.id).then(res => {
                this.store = res.data;
                if (this.pvRatio) {
                    this.store.commission_rate = this.pvRatio
                }
            });
        },
        goPay() {
            // 如果按钮已禁用，直接返回，防止多次点击
            if (this.isPayButtonDisabled) {
                return;
            }
            if (this.user_deduction && !this.isDeductionValid) {
                uni.showToast({
                    title: '请输入有效的抵扣金额',
                    icon: 'none'
                });
                return;
            }
            // 判断抵扣金额是否大于订单金额
            if (this.user_deduction && parseFloat(this.use_amount) > parseFloat(this.amount)) {
                console.log('判断抵扣金额是否大于订单金额');


                uni.showToast({
                    title: '抵扣金额不能超过订单金额',
                    icon: 'none'
                });
                return;
            }
            // 判断金额是否为空
            if (!this.amount) {
                uni.showToast({
                    title: '请输入金额',
                    icon: 'none'
                });
                return;
            }
            // 判断支付方式是否选择
            if (!this.pay_type) {
                uni.showToast({
                    title: '请选择支付方式',
                    icon: 'none'
                });
                return;
            }

            // 设置按钮为禁用状态
            this.isPayButtonDisabled = true;

            let money;
            if (this.user_deduction) {
                money = this.finalPayAmount; // 使用计算属性的值
            } else {
                money = this.amount;
            }

            // 调用支付接口
            createPay({
                money: money,
                mer_id: this.id,
                pay_type: this.pay_type,
                is_app: 1,
                user_deduction: this.use_amount,
                commission_rate: this.pvRatio
            })
                .then(res => {
                    console.log('支付接口返回数据：', res);
                    console.log(res.data);
                    const currentId = this.id;
                    // 零元支付判断
                    if (res.data.result && money == 0.00) {
                        console.log('零元支付成功：', res);
                        uni.showToast({
                            title: '支付成功',
                            icon: 'success'
                        });
                        setTimeout(() => {
                            uni.redirectTo({
                                url: `/pages/store/life/merchant?id=${currentId}`
                            });
                        }, 2000);
                        return; // 提前返回，不执行后续平台特定代码
                    }

                    // #ifdef MP-WEIXIN
                    // 小程序环境下的支付
                    if (res.data.result && res.data.result.config) {
                        let config = res.data.result.config;
                        wx.requestPayment({
                            provider: 'wxpay',
                            timeStamp: String(config.time_stamp),
                            nonceStr: config.nonce_str,
                            package: config.package,
                            signType: config.signType,
                            paySign: config.pay_sign,
                            success: (res) => {  // 使用箭头函数
                                // console.log('支付成功：', res);
                                uni.showToast({
                                    title: '支付成功',
                                    icon: 'success'
                                });
                                // 重置按钮状态
                                this.isPayButtonDisabled = false;


                                setTimeout(() => {
                                    uni.redirectTo({
                                        url: `/pages/store/life/merchant?id=${currentId}`
                                    })
                                }, 1000)
                            },
                            fail: (err) => {  // 使用箭头函数
                                // console.error('支付失败：', err);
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
                                // 重置按钮状态
                                this.isPayButtonDisabled = false;
                                setTimeout(() => {
                                    uni.redirectTo({
                                        url: `/pages/store/life/merchant?id=${currentId}`
                                    })
                                }, 2000);
                            }
                        });
                    }
                    // #endif

                    // #ifdef H5
                    // H5环境下的支付
                    if (res.data.result && res.data.result.config) {
                        let config = res.data.result.config;

                        // 判断是否在微信浏览器中
                        if (this.isWeixinBrowser()) {
                            // 微信内H5支付
                            this.onBridgeReady(config);
                        } else {
                            // 普通H5支付，可能需要跳转到支付页面
                            window.location.href = res.data.result.mweb_url || '';
                        }
                    }
                    // #endif

                    // #ifdef APP-PLUS
                    // APP环境下的支付
                    if (res.data.result && res.data.result.config) {
                        let config = res.data.result.config;
                        uni.requestPayment({
                            provider: 'wxpay', // 或者 'alipay'
                            orderInfo: config, // 订单数据
                            success: function (res) {
                                console.log('支付成功：', res);
                                uni.showToast({
                                    title: '支付成功',
                                    icon: 'success'
                                });
                                // 重置按钮状态
                                that.isPayButtonDisabled = false;
                                setTimeout(() => {
                                    uni.redirectTo({
                                        url: `/pages/store/life/merchant?id=${currentId}`
                                    })
                                }, 1000)
                            },
                            fail: function (err) {
                                console.error('支付失败：', err);
                                uni.showToast({
                                    title: '支付失败',
                                    icon: 'none'
                                });
                                // 重置按钮状态
                                this.isPayButtonDisabled = false;
                                setTimeout(() => {
                                    uni.redirectTo({
                                        url: `/pages/store/life/merchant?id=${currentId}`
                                    })
                                }, 2000);
                            }
                        });
                    }
                    // #endif

                    // 如果没有匹配的平台或支付参数不存在
                    if (!res.data.result) {
                        console.error('支付参数不存在或数据结构不对：', res);
                        uni.showToast({
                            title: res.message || '支付参数错误',
                            icon: 'none'
                        });
                        uni.navigateTo({
                            url: `/pages/store/life/merchant?id=${currentId}`
                        });
                    }

                })
                .catch(err => {
                    console.log('创建支付订单失败：', err);
                    uni.showToast({
                        title: err || '创建订单失败',
                        icon: 'none'
                    });
                    // 重置按钮状态
                    this.isPayButtonDisabled = false;
                    console.log(this.isPayButtonDisabled);
                    console.log(currentId);

                    // 创建订单失败也返回上一页
                    uni.navigateTo({
                        url: `/pages/store/life/merchant?id=${currentId}`
                    });
                });
        },
        // 判断是否在微信浏览器中
        isWeixinBrowser() {
            // #ifdef H5
            const ua = navigator.userAgent.toLowerCase();
            return ua.indexOf('micromessenger') !== -1;
            // #endif
            return false;
        },

        // 微信JSAPI支付
        onBridgeReady(config) {
            // #ifdef H5
            if (typeof WeixinJSBridge === "undefined") {
                if (document.addEventListener) {
                    document.addEventListener('WeixinJSBridgeReady', () => this.callWeixinJSBridge(config), false);
                } else if (document.attachEvent) {
                    document.attachEvent('WeixinJSBridgeReady', () => this.callWeixinJSBridge(config));
                    document.attachEvent('onWeixinJSBridgeReady', () => this.callWeixinJSBridge(config));
                }
            } else {
                this.callWeixinJSBridge(config);
            }
            // #endif
        },

        callWeixinJSBridge(config) {
            // #ifdef H5
            const currentId = this.id;
            const that = this; // 保存Vue实例引用
            console.log('调用微信JSAPI支付：', config);

            WeixinJSBridge.invoke('getBrandWCPayRequest', {
                "appId": config.appId,
                "timeStamp": config.time_stamp,
                "nonceStr": config.nonce_str,
                "package": config.package,
                "signType": config.signType || "RSA",
                "paySign": config.pay_sign
            }, function (res) {
                if (res.err_msg == "get_brand_wcpay_request:ok") {
                    uni.showToast({
                        title: '支付成功',
                        icon: 'success'
                    });
                    // 重置按钮状态

                    setTimeout(() => {
                        uni.redirectTo({
                            url: `/pages/store/life/merchant?id=${currentId}`
                        })
                    }, 1000);
                } else if (res.err_msg == "get_brand_wcpay_request:cancel") {
                    uni.showToast({
                        title: '您已取消支付',
                        icon: 'none'
                    });
                    setTimeout(() => {
                        uni.redirectTo({
                            url: `/pages/store/life/merchant?id=${currentId}`
                        })
                    }, 2000);
                } else {
                    uni.showToast({
                        title: '支付失败',
                        icon: 'none'
                    });
                    setTimeout(() => {
                        uni.redirectTo({
                            url: `/pages/store/life/merchant?id=${currentId}`
                        })
                    }, 2000);
                }
                // 无论支付结果如何，都重置按钮状态
                that.isPayButtonDisabled = false;
            });
            // #endif
        },

        switchAccount() {
            // 切换商家账户登录的逻辑
            uni.showToast({
                title: '切换商家账户',
                icon: 'none'
            });
        }
    }
}
</script>

<style scoped lang="scss">
/* 整体容器 */
.container {
    display: flex;
    flex-direction: column;
    background-color: #ffffff;
    min-height: 100vh;
    padding: 40rpx 40rpx;
    box-sizing: border-box;
}

/* 店铺信息区域 */
.store-info {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 30rpx;
    margin-bottom: 20rpx;
}

.store-image {
    width: 120rpx;
    height: 120rpx;
    border-radius: 10rpx;
    margin-right: 20rpx;
    background-color: #f5f5f5;
}

.store-text {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.store-name {
    font-size: 35rpx;
    color: #333;
    margin-bottom: 10rpx;
    font-weight: bold;

}

.reward {
    font-size: 26rpx;
    color: #999;
}

.friendBox {
    display: flex;
    justify-content: space-between;
    margin: 20rpx 0;

    .tofied {
        color: #19afff;
    }

}

/* 金额输入区域 */
.amount-section {
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-bottom: 20rpx;
}

.input {
    display: flex;
    align-items: center;

    text {
        font-size: 60rpx;
        font-weight: bold;
    }

    input {
        width: 400rpx;
        height: 94rpx;
        text-align: center;
        font-size: 60rpx;
    }
}

/* 支付方式选择 */
.payment-method {
    display: flex;
    align-items: center;
    margin: 20rpx 0;
}

.payment-label {
    font-size: 30rpx;
    color: #333;
    margin-right: 20rpx;
}

.radio-group {
    display: flex;
    flex-direction: row;
}

.radio-label {
    display: flex;
    align-items: center;
    margin-right: 20rpx;
    font-size: 28rpx;
    color: #333;
}

/* 抵用券信息 */
.coupon-info {
    font-size: 26rpx;
    color: #999;
    margin: 40rpx;
    display: flex;
}

/* 支付按钮 */
.pay-button {
    width: 100%;
    height: 80rpx;
    line-height: 80rpx;
    font-size: 30rpx;
    border-radius: 50rpx;
    background-color: #19afff;
    color: #ffffff;
    text-align: center;

    /* 添加禁用状态样式 */
    &[disabled] {
        background-color: #cccccc;
        opacity: 0.8;
    }
}

/* 切换商家账户登录 */
.switch-account {
    margin-top: 30rpx;
    text-align: center;
    font-size: 26rpx;
    color: #007aff;
    text-decoration: underline;
}

/* 抵扣金额输入区域 */
.deduction-input-area {
    display: flex;
    flex-direction: column;
    margin: 10rpx 0;

    .deduction-input {
        border: 1px solid #eee;
        border-radius: 8rpx;
        padding: 10rpx;
        margin: 10rpx 0;
        width: 300rpx;
        background-color: #f9f9f9;
    }
}

.pColor {
    color: #ff6b00;
    font-weight: bold;
}
</style>