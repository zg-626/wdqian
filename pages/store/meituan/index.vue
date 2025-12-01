<template>
    <view class="container">
        <!-- 顶部支付信息 -->
        <view class="pay-header">
            <view class="pay-title">请支付</view>
            <view class="pay-countdown">剩余支付时间: {{ countdownTime }}</view>
        </view>

        <!-- 支付详情 -->
        <view class="payment-details">
            <view class="detail-title">支付明细</view>

            <view class="detail-item">
                <text>商品总计</text>
                <text>¥{{ productTotal }}</text>
            </view>

            <view class="detail-item discount-item" v-if="user_deduction && parseFloat(use_amount) > 0">
                <text>抵用券抵扣</text>
                <text class="discount-amount">-¥{{ use_amount }}</text>
            </view>

            <view class="total-amount">
                <text>实付</text>
                <text class="amount">¥{{ user_deduction ? finalPayAmount : finalAmount }}</text>
            </view>
        </view>

        <!-- 抵用券信息 -->
        <view class="coupon-info" v-if="userinfo.coupon_amount">
            <view class="coupon-left">
                <view v-if="parseFloat(userinfo.coupon_amount) > 0">
                    <view v-if="!user_deduction" class="coupon-available">
                        <text class="coupon-label">当前可抵用券金额</text>
                        <text class="coupon-value">{{ userinfo.coupon_amount }}元</text>
                    </view>
                    <view v-else class="deduction-input-area">
                        <view class="input-wrapper">
                            <text class="input-label">抵用券金额：</text>
                            <input type="digit" v-model="use_amount" class="deduction-input" placeholder="请输入抵用券额"
                                @input="handleDeductionChange" />

                        </view>
                    </view>
                </view>
                <text v-else class="coupon-label no-coupon">暂无抵用券</text>
            </view>
            <view v-if="parseFloat(userinfo.coupon_amount) > 0" class="checkbox-container" @click="changeDeduction">
                <view class="checkbox integral_checked">
                    <view class="iconfont icon-weixuanzhong" v-if="!user_deduction"></view>
                    <view class='iconfont icon-xuanzhong1' v-else></view>
                </view>
                <text class="checkbox-label">使用抵用券</text>
            </view>
        </view>

        <!-- 支付方式 -->
        <view class="payment-method">
            <view class="method-title">支付方式</view>
            <view class="method-item selected">
                <view class="method-icon wechat-icon">
                    <text class="iconfont icon-weixinzhifu"></text>
                </view>
                <view class="method-name">微信支付</view>
                <view class="method-selected">
                    <text class="iconfont icon-xuanzhong1"></text>
                </view>
            </view>
        </view>

        <!-- 支付按钮 -->
        <view class="pay-button-container">
            <button class="pay-button" @click="goPay" :disabled="isPayButtonDisabled">
                ¥{{ user_deduction ? finalPayAmount : finalAmount }} 继续支付
            </button>
        </view>
    </view>
</template>



<script>
import { meituanPay, getOrderDetail } from '@/api/meituan';
import { createPay, userDeduction } from '@/api/order';
import { getUserInfo, loginMobile } from '@/api/user';
import { configMap } from '@/utils';
import { mapGetters } from 'vuex';
import webUni from '../webview.js'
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

            // 美团收银台相关数据
            countdownTime: '00:15:08',
            productTotal: '25.20',
            serviceFee: '1.26',
            discountAmount: '0.00',
            finalAmount: '26.46',
            pointsReward: '1.52',
            coinReward: '26.46',
            hasDiscount: true,
            isPayButtonDisabled: false,
            FormData: {},
            isDeductionValid: true, // 新增：标记抵用券额是否有效
            isOrderExpired: false, // 新增：标记订单是否已超时
            returnUrl: '', // 新增：支付成功后跳转的页面''
        }
    },
    computed: {
        ...configMap({ hide_mer_status: 1, recommend_switch: 0, navigation: {} }, mapGetters(['isLogin', 'viewColor'])),

        // 计算最终支付金额（考虑抵扣）
        finalPayAmount() {
            if (!this.finalAmount || isNaN(parseFloat(this.finalAmount))) {
                return '0.00';
            }

            if (!this.user_deduction || !this.use_amount || isNaN(parseFloat(this.use_amount))) {
                return this.finalAmount;
            }

            // 计算剩余支付金额，确保不小于0
            const remainAmount = Math.max(0, parseFloat(this.finalAmount) - parseFloat(this.use_amount));
            return remainAmount.toFixed(2);
        }
    },
    onLoad(options) {
        console.log(options, 'options');
        this.FormData = options;
        // 获取美团传过来的参数
        this.returnUrl = options.returnUrl;
        if (options.phone) {
            this.phone = options.phone;
        }
        if (options.tradeNo) {
            this.trade_no = options.tradeNo;
        }

        // 获取其他参数
        if (options.orderId) {
            this.id = options.orderId;
            // this.getOrder(this.id);
        }

        // 启动倒计时
        this.startCountdown();
        this.loginMobile()
    },
    mounted() {
        this.startCountdown();

    },
    methods: {
        loginMobile() {
            let that = this;
            loginMobile({
                phone: that.phone,
                sms_code: 1234,
                user_type: 'h5',
            }).then(({
                data
            }) => {
                that.$store.commit("LOGIN", {
                    'token': data.token,
                    'time': data.exp
                });
                that.$store.commit("SETUID", data.user.uid);
                that.$store.commit('UPDATE_USERINFO', data.user);
                this.getOrder(this.id);
                console.log(data);
                this.userinfo = data.user;
            })
                .catch(res => {
                    that.$util.Tips({
                        title: res
                    });
                });

        },
        getOrder(id) {
            getOrderDetail(id).then(res => {
                console.log(res);
                this.store = res.data.store
                this.productTotal = res.data.pay_price
                this.finalAmount = res.data.pay_price
                this.mer_id = res.data.mer_id

                // 获取订单创建时间并启动倒计时
                if (res.data.create_time) {
                    this.startCountdownFromCreateTime(res.data.create_time);
                } else {
                    // 如果没有创建时间，使用默认倒计时
                    this.startCountdown();
                }
                // this.getUserInfo()
                // this.getConfirm()
            })
        },
        handleAmountChange() {
            if (this.user_deduction) {
                this.getConfirm();
            }
        },
        changeDeduction: function (e) {
            // console.log(this.user_deduction);

            this.user_deduction = !this.user_deduction;

            // 不再调用 getConfirm 接口
            // this.getConfirm();

            // 直接设置抵用券额
            if (this.user_deduction) {
                // 默认使用全部可用抵用券额，但不超过订单金额
                if (parseFloat(this.userinfo.coupon_amount) > parseFloat(this.finalAmount)) {
                    this.use_amount = this.finalAmount;
                } else {
                    this.use_amount = this.userinfo.coupon_amount;
                }
            } else {
                this.use_amount = 0;
            }
        },

        // 添加抵用券输入验证方法
        handleDeductionChange() {
            // 确保输入的是有效数字
            if (isNaN(parseFloat(this.use_amount)) || this.use_amount === '') {
                this.isDeductionValid = false;
                return;
            }

            // 确保抵扣金额不为负数
            if (parseFloat(this.use_amount) < 0) {
                jWeixin.miniProgram.showToast({
                    title: '抵用券金额不能为负数',
                    icon: 'none'
                });
                this.use_amount = 0;
                this.isDeductionValid = false;
                return;
            }

            // 确保抵扣金额不超过可用抵扣金额
            if (parseFloat(this.use_amount) > parseFloat(this.userinfo.coupon_amount)) {
                jWeixin.miniProgram.showToast({
                    title: '抵用券金额不能超过可用额度',
                    icon: 'none'
                });
                this.use_amount = this.userinfo.coupon_amount;
                this.isDeductionValid = false;
                return;
            }

            // 确保抵扣金额不超过订单金额
            if (parseFloat(this.use_amount) > parseFloat(this.finalAmount)) {
                jWeixin.miniProgram.showToast({
                    title: '抵用券金额不能超过商品总计',
                    icon: 'none'
                });
                this.use_amount = this.finalAmount;
                this.isDeductionValid = false;
                return;
            }

            // 验证通过
            this.isDeductionValid = true;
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
                jWeixin.miniProgram.showToast({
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
            jWeixin.miniProgram.navigateTo({
                url: `/pages/store/life/friend?id=${id}&pvRatio=${ratio}`
            })
        },

        goPay() {
            // 如果按钮已禁用，直接返回，防止多次点击
            if (this.isPayButtonDisabled) {
                return;
            }
            // if(this.isOrderExpired = true){
            //      jWeixin.miniProgram.showToast({
            //         title: '订单已过期',
            //         icon: 'none'
            //     });
            //     return;
            // }
            // 检查抵用券额是否有效
            if (this.user_deduction && !this.isDeductionValid) {
                jWeixin.miniProgram.showToast({
                    title: '请输入有效的抵用券额',
                    icon: 'none'
                });
                return;
            }

            // 判断抵用券额是否大于订单金额
            if (this.user_deduction && parseFloat(this.use_amount) > parseFloat(this.finalAmount)) {
                jWeixin.miniProgram.showToast({
                    title: '抵用券额不能超过订单金额',
                    icon: 'none'
                });
                return;
            }

            // 设置按钮为禁用状态
            this.isPayButtonDisabled = true;

            // 确定最终支付金额
            let money;
            if (this.user_deduction) {
                money = this.finalPayAmount; // 使用计算属性的值
            } else {
                money = this.finalAmount;
            }

            // if (parseFloat(this.user_deduction ? this.finalPayAmount : this.finalAmount) == 0.00) {
            //     console.log('零元购买，直接视为支付成功', jWeixin);
            //     uni.showToast({
            //         title: '支付成功',
            //         icon: 'success'
            //     });
            //     setTimeout(() => {
            //         jWeixin.miniProgram.navigateBack({ delta: 1 });
            //     }, 1000);
            //     return; // 直接返回，不执行后续支付逻辑
            // }
            // 调用美团支付接口
            meituanPay({
                phone: this.phone, // 美团测手机号，需要美团传过来
                trade_no: this.trade_no, // 美团测订单号，需要美团传过来
                pay_type: 'routine', // 固定参数
                is_app: 1, // 固定参数
                user_deduction: this.user_deduction ? this.use_amount : 0 // 添加抵用券额参数
            })
                .then(res => {
                    console.log('美团支付接口返回数据：', res);
                    console.log(res.data);
                    // const currentId = this.id;
                    // 零元购特殊处理：如果最终支付金额为0，直接视为支付成功
                    // uni.showToast({
                    //         title: res.data,
                    //         icon: 'success'
                    //     });
                    if (parseFloat(this.user_deduction ? this.finalPayAmount : this.finalAmount) == 0.00 &&
                        (res.datastatus == 'success')) {
                        console.log('零元购买，直接视为支付成功');
                        uni.showToast({
                            title: '支付成功',
                            icon: 'success'
                        });
                        setTimeout(() => {
                            jWeixin.miniProgram.navigateBack({ delta: 1 });
                        }, 4000);
                        return; // 直接返回，不执行后续支付逻辑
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
                            success: function (res) {
                                console.log('支付成功：', res);
                                jWeixin.miniProgram.showToast({
                                    title: '支付成功',
                                    icon: 'success'
                                });
                                // setTimeout(() => {
                                //      jWeixin.miniProgram.redirectTo({
                                //         url: `/pages/store/life/merchant?id=${currentId}`
                                //     })
                                // }, 1000)
                            },
                            fail: function (err) {
                                console.error('支付失败：', err);
                                if (err.errMsg && (err.errMsg.indexOf('cancel') > -1 || err.errMsg.indexOf('用户取消') > -1)) {
                                    jWeixin.miniProgram.showToast({
                                        title: '您已取消支付',
                                        icon: 'none'
                                    });
                                } else {
                                    jWeixin.miniProgram.showToast({
                                        title: '支付失败',
                                        icon: 'none'
                                    });
                                }
                                // setTimeout(() => {
                                //      jWeixin.miniProgram.redirectTo({
                                //         url: `/pages/store/life/merchant?id=${currentId}`
                                //     })
                                // }, 2000);
                            }
                        });
                    }
                    // #endif

                    // #ifdef H5
                    // H5环境下的支付
                    if (res.data.result && res.data.result.config) {
                        let config = res.data.result.config;
                        console.log(config);
                        //  jWeixin.miniProgram.showModal({
                        //     title: '是否微信浏览器' + this.isWeixinBrowser(),
                        //     content: '',
                        //     showCancel: true
                        // })
                        //  jWeixin.miniProgram.showModal({
                        //     title: 'H5支付开始'+ config,
                        //     content: '',
                        //     showCancel: true
                        // })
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
                        jWeixin.miniProgram.requestPayment({
                            provider: 'wxpay', // 或者 'alipay'
                            orderInfo: config, // 订单数据
                            success: function (res) {
                                console.log('支付成功：', res);
                                jWeixin.miniProgram.showToast({
                                    title: '支付成功',
                                    icon: 'success'
                                });
                                // setTimeout(() => {
                                //      jWeixin.miniProgram.redirectTo({
                                //         url: `/pages/store/life/merchant?id=${currentId}`
                                //     })
                                // }, 1000)
                            },
                            fail: function (err) {
                                console.error('支付失败：', err);
                                jWeixin.miniProgram.showToast({
                                    title: '支付失败',
                                    icon: 'none'
                                });
                                // setTimeout(() => {
                                //      jWeixin.miniProgram.redirectTo({
                                //         url: `/pages/store/life/merchant?id=${currentId}`
                                //     })
                                // }, 2000);
                            }
                        });
                    }
                    // #endif

                    if (res.data.status == 'success') {
                        console.log('支付成功：', res);
                        uni.showToast({
                            title: '支付成功',
                            icon: 'success'
                        });
                        setTimeout(() => {
                            jWeixin.miniProgram.navigateBack({ delta: 1 })
                        })
                        // setTimeout(() => {
                        //      jWeixin.miniProgram.redirectTo({
                        //         url: `/pages/store/life/merchant?id=${currentId}`
                        //     })
                        // }, 2000);
                    } else {
                        // 详细记录接口返回的原始错误信息，方便调试
                        console.error('美团支付接口返回非成功状态:', JSON.stringify(res));

                        let displayMessage = '支付处理失败，请稍后重试'; // 默认的通用错误提示

                        // 尝试从不同层级获取更具体的错误信息
                        if (res.message) { // meituanPay Promise 返回的顶层 message
                            displayMessage = res.message;
                        } else if (res.data && res.data.message) { // res.data 中的 message
                            displayMessage = res.data.message;
                        } else if (res.data && res.data.result && res.data.result.message) { // res.data.result 中的 message
                            displayMessage = res.data.result.message;
                        } else if (res.data && res.data.result && typeof res.data.result.status === 'string') {
                            // 如果有 status 字段，也可以作为提示的一部分
                            displayMessage = `支付处理失败，状态: ${res.data.result.status}`;
                        }

                        jWeixin.miniProgram.showToast({
                            title: displayMessage,
                            icon: 'none',
                            duration: 3000 // 错误提示可以显示稍长时间
                        });

                        this.isPayButtonDisabled = false; // 恢复支付按钮状态
                    }
                })
                .catch(err => {
                    console.log('创建美团支付订单失败：', err);
                    jWeixin.miniProgram.showToast({
                        title: err || '创建订单失败',
                        icon: 'none'
                    });
                    // 创建订单失败也返回上一页
                    //  jWeixin.miniProgram.navigateTo({
                    //     url: `/pages/store/life/merchant?id=${currentId}`
                    // });
                    // 恢复按钮状态
                    this.isPayButtonDisabled = false;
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
            //  jWeixin.miniProgram.showModal({
            //     title: 'WeixinJSBridge' + WeixinJSBridge,
            //     content: '',
            //     showCancel: true
            // })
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
            console.log('调用微信JSAPI支付：', config);
            // webUni.postMessage({
            //     data: {
            //         action: 'wxpay',
            //         config: config,
            //        type: 'uni'
            //     }
            // })
            // webUni.navigateBack({
            //     delta: 1
            // });
            jWeixin.miniProgram.postMessage({
                data: {
                    config
                }
            })
            jWeixin.miniProgram.navigateBack({
                delta: 1
            });
            return;
            WeixinJSBridge.invoke('getBrandWCPayRequest', {
                "appId": config.appId,
                "timeStamp": config.time_stamp,
                "nonceStr": config.nonce_str,
                "package": config.package,
                "signType": config.signType || "RSA",
                "paySign": config.pay_sign
            }, function (res) {
                if (res.err_msg == "get_brand_wcpay_request:ok") {
                    jWeixin.miniProgram.showToast({
                        title: '支付成功',
                        icon: 'success'
                    });
                    // setTimeout(() => {
                    //      jWeixin.miniProgram.redirectTo({
                    //         url: `/pages/store/life/merchant?id=${currentId}`
                    //     })
                    // }, 1000);
                } else if (res.err_msg == "get_brand_wcpay_request:cancel") {
                    jWeixin.miniProgram.showToast({
                        title: '您已取消支付',
                        icon: 'none'
                    });
                    // setTimeout(() => {
                    //      jWeixin.miniProgram.redirectTo({
                    //         url: `/pages/store/life/merchant?id=${currentId}`
                    //     })
                    // }, 2000);
                } else {

                    jWeixin.miniProgram.showToast({
                        title: res.err_msg,
                        icon: 'none'
                    });
                    // setTimeout(() => {
                    //      jWeixin.miniProgram.redirectTo({
                    //         url: `/pages/store/life/merchant?id=${currentId}`
                    //     })
                    // }, 2000);
                }
            });
            // #endifs
        },

        // 倒计时方法
        startCountdown() {
            // 清除可能存在的旧定时器
            if (this.countdownInterval) {
                clearInterval(this.countdownInterval);
            }

            // 设置初始倒计时时间（15分钟8秒）
            let totalSeconds = 15 * 60 + 8;

            // 更新显示
            this.updateCountdownDisplay(totalSeconds);

            // 设置定时器，每秒更新一次
            this.countdownInterval = setInterval(() => {
                totalSeconds--;

                // 如果倒计时结束
                if (totalSeconds <= 0) {
                    clearInterval(this.countdownInterval);
                    // 可以在这里添加倒计时结束后的逻辑，比如自动返回或提示用户
                    jWeixin.miniProgram.showToast({
                        title: '支付超时',
                        icon: 'none'
                    });
                    setTimeout(() => {
                        jWeixin.miniProgram.navigateBack();
                    }, 1500);
                    return;
                }

                // 更新显示
                this.updateCountdownDisplay(totalSeconds);
            }, 1000);
        },

        // 根据创建时间计算倒计时
        startCountdownFromCreateTime(createTimeStr) {
            // 清除可能存在的旧定时器
            if (this.countdownInterval) {
                clearInterval(this.countdownInterval);
            }

            // 解析创建时间
            const createTime = new Date(createTimeStr.replace(/-/g, '/'));
            const now = new Date();

            // 计算订单已经存在的时间（秒）
            const elapsedSeconds = Math.floor((now - createTime) / 1000);

            // 订单有效期为15分钟（900秒）
            const orderValidPeriod = 15 * 60;

            // 计算剩余时间
            let remainingSeconds = orderValidPeriod - elapsedSeconds;

            // 如果已经超时
            if (remainingSeconds <= 0) {
                this.countdownTime = '00:00';
                jWeixin.miniProgram.showToast({
                    title: '支付已超时',
                    icon: 'none'
                });
                this.isOrderExpired = true;
                setTimeout(() => {
                    jWeixin.miniProgram.navigateBack();
                }, 1500);
                return;
            }

            // 更新显示
            this.updateCountdownDisplay(remainingSeconds);

            // 设置定时器，每秒更新一次
            this.countdownInterval = setInterval(() => {
                remainingSeconds--;

                // 如果倒计时结束
                if (remainingSeconds <= 0) {
                    clearInterval(this.countdownInterval);
                    jWeixin.miniProgram.showToast({
                        title: '支付超时',
                        icon: 'none'
                    });
                    this.isOrderExpired = true;
                    setTimeout(() => {
                        jWeixin.miniProgram.navigateBack();
                    }, 1500);
                    return;
                }

                // 更新显示
                this.updateCountdownDisplay(remainingSeconds);
            }, 1000);
        },
        // 更新倒计时显示
        updateCountdownDisplay(totalSeconds) {
            const minutes = Math.floor(totalSeconds / 60);
            const seconds = totalSeconds % 60;

            // 格式化为 MM:SS 格式
            this.countdownTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        },

        switchAccount() {
            // 切换商家账户登录的逻辑
            jWeixin.miniProgram.showToast({
                title: '切换商家账户',
                icon: 'none'
            });
        }
    },

    // 处理抵用券额变化
    handleDeductionChange() {
        // 确保抵用券额不超过可用抵用券额
        this.isDeductionValid = true; // 默认为有效
        if (isNaN(parseFloat(this.use_amount))) {
            this.use_amount = 0;
            this.isDeductionValid = false;
            return;
        }

        if (parseFloat(this.use_amount) > parseFloat(this.userinfo.coupon_amount)) {
            this.use_amount = this.userinfo.coupon_amount;
            jWeixin.miniProgram.showToast({
                title: '抵用券额不能超过可用抵用券额',
                icon: 'none'
            });
            this.isDeductionValid = false;
            return;
        }

        // 确保抵用券额不超过订单金额
        if (parseFloat(this.use_amount) > parseFloat(this.finalAmount)) {
            this.use_amount = this.finalAmount;
            jWeixin.miniProgram.showToast({
                title: '抵用券额不能超过订单金额',
                icon: 'none'
            });
            this.isDeductionValid = false;
            return;
        }

        // 确保抵用券额不为负数
        if (parseFloat(this.use_amount) < 0) {
            this.use_amount = 0;
            this.isDeductionValid = false;
            return;
        }
    },

    beforeDestroy() {
        // 清除倒计时
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
        }
    }
}
</script>
<style lang="scss" scoped>
.container {
    padding: 30rpx;
    background-color: #f5f5f5;
}

.pay-header {
    background: linear-gradient(135deg, #4CAF50, #2E7D32);
    color: #fff;
    padding: 40rpx 30rpx;
    border-radius: 16rpx;
    margin-bottom: 30rpx;
    box-shadow: 0 4rpx 12rpx rgba(46, 125, 50, 0.2);
}

.pay-title {
    font-size: 36rpx;
    font-weight: bold;
    margin-bottom: 20rpx;
}

.pay-countdown {
    font-size: 28rpx;
    opacity: 0.9;
}

.payment-details,
.coupon-info,
.payment-method {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 30rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.detail-title,
.method-title {
    font-size: 32rpx;
    font-weight: bold;
    margin-bottom: 30rpx;
    position: relative;
    padding-left: 20rpx;
}

.detail-title::before,
.method-title::before {
    content: '';
    position: absolute;
    left: 0;
    top: 6rpx;
    width: 8rpx;
    height: 32rpx;
    background-color: #4CAF50;
    border-radius: 4rpx;
}

.detail-item {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20rpx;
    font-size: 28rpx;
    color: #333;
}

.discount-item {
    color: #4CAF50;
}

.discount-amount {
    color: #4CAF50;
    font-weight: bold;
}

.total-amount {
    display: flex;
    justify-content: space-between;
    margin-top: 30rpx;
    padding-top: 30rpx;
    border-top: 1px solid #eee;
}

.amount {
    font-size: 36rpx;
    font-weight: bold;
    color: #4CAF50;
}

.coupon-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.coupon-left {
    flex: 1;
}

.coupon-available {
    display: flex;
    flex-direction: column;
}

.coupon-label {
    font-size: 28rpx;
    color: #666;
    margin-bottom: 10rpx;
}

.coupon-value {
    font-size: 32rpx;
    font-weight: bold;
    color: #4CAF50;
}

.no-coupon {
    color: #999;
}

.deduction-input-area {
    width: 100%;
}

.input-wrapper {
    display: flex;
    align-items: center;
    background-color: #f9f9f9;
    border-radius: 8rpx;
    padding: 10rpx 20rpx;
    border: 1px solid #e0e0e0;
}

.input-label {
    font-size: 28rpx;
    color: #666;
    white-space: nowrap;
    margin-right: 10rpx;
}

.deduction-input {
    flex: 1;
    height: 60rpx;
    font-size: 28rpx;
    background-color: transparent;
}

.input-unit {
    font-size: 28rpx;
    color: #666;
    margin-left: 5rpx;
}

.checkbox-container {
    display: flex;
    align-items: center;
    margin-left: 20rpx;
}

.checkbox {
    width: 40rpx;
    height: 40rpx;
    border-radius: 50%;
    border: 1px solid #ddd;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 10rpx;
}

.checkbox .iconfont {
    font-size: 40rpx;
    color: #4CAF50;
}

.checkbox-label {
    font-size: 28rpx;
    color: #333;
}

.method-item {
    display: flex;
    align-items: center;
    padding: 20rpx 0;
}

.method-icon {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 20rpx;
}

.wechat-icon {
    background-color: #4CAF50;
}

.wechat-icon .iconfont {
    color: #fff;
    font-size: 36rpx;
}

.method-name {
    flex: 1;
    font-size: 28rpx;
}

.method-selected .iconfont {
    font-size: 40rpx;
    color: #4CAF50;
}

.pay-button-container {
    margin-top: 60rpx;
    padding-bottom: 40rpx;
}

.pay-button {
    background: linear-gradient(135deg, #4CAF50, #2E7D32);
    color: #fff;
    border: none;
    border-radius: 50rpx;
    height: 90rpx;
    line-height: 90rpx;
    font-size: 32rpx;
    font-weight: bold;
    box-shadow: 0 6rpx 16rpx rgba(46, 125, 50, 0.3);
}

.pay-button:active {
    transform: scale(0.98);
}

.pay-button[disabled] {
    background: linear-gradient(135deg, #A5D6A7, #81C784);
    opacity: 0.7;
}

.integral_checked {
    border: none;
}
</style>