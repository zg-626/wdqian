<template>
    <view class="container">
        <!-- 顶部店铺信息 -->
        <!-- <view class="store-info">
            <image class="store-image" :src="store.mer_avatar" mode="aspectFill"></image>
            <view class="store-text">
                <text class="store-name">{{ store.mer_name }}</text>
                <text class="reward">积分奖励 {{ store.commission_rate }} %</text>
            </view>
        </view> -->
        <view class="search">
            <view class="search-box">
                <view class="search-input">
                    <!-- <text class="search-icon">搜索</text> -->
                    <input type="text" placeholder="好友手机号" v-model="searchKeyword"
                        @input="searchKeyword = $event.detail.value" />
                </view>
                <button class="search-button" @click="search">搜索</button>
            </view>
        </view>

        <!-- 搜索结果展示 -->
        <view class="search-result" v-if="searchDone">
            <!-- 找到好友情况 -->
            <view class="friend-info" v-if="friendFound">
                <image class="friend-avatar" :src="friendInfo.avatar" mode="aspectFill"></image>
                <view class="friend-detail">
                    <text class="friend-name">{{ friendInfo.nickname || '未设置昵称' }}</text>
                    <text class="friend-phone">{{ friendInfo.phone }}</text>
                </view>
            </view>

            <!-- 未找到好友情况 -->
            <view class="no-friend" v-else>
                <text class="no-friend-text">该手机号尚未注册，是否为其注册？</text>
                <button class="register-btn" @click="showRegisterPopup">为Ta注册</button>
            </view>
        </view>

        <!-- 金额输入 - 始终显示 -->
        <view class="amount-section">
            <view class='input'>
                <text>￥</text>
                <input placeholder="请输入金额" type='digit' placeholder-class='placeholder' v-model="amount"></input>
            </view>
        </view>

        <!-- 支付方式选择 - 始终显示 -->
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

        <!-- 支付按钮 - 始终显示 -->
        <button class="pay-button" type="primary" @click="goPay">
            去支付
        </button>
        <view class="myself" @click="switchAccount()">
            为自己下单
        </view>

        <!-- 遮罩层 -->
        <view class="mask" v-if="showRegister" @click="closeRegisterPopup"></view>

        <!-- 注册弹窗 -->
        <view class="register-popup" v-if="showRegister">
            <view class="register-header">
                <text class="register-title">注册账号</text>
                <text class="register-close" @click="closeRegisterPopup">×</text>
            </view>

            <view class="register-content">
                <view class="form-item">
                    <text class="form-label">手机号</text>
                    <input class="form-input" type="text" :value="searchKeyword" disabled />
                </view>

                <view class="form-item">
                    <text class="form-label">短信验证码</text>
                    <view class="verify-code-box">
                        <input class="form-input code-input" type="number" maxlength="6" v-model="verifyCode"
                            placeholder="请输入验证码" />
                        <button class="send-code-btn" :disabled="codeSending" @click="handleVerify">
                            {{ codeSending ? `${countdown}s后重发` : '获取验证码' }}
                        </button>
                    </view>
                </view>
            </view>

            <button class="register-confirm-btn" @click="confirmRegister" :disabled="!verifyCode">注册并下单</button>
        </view>

        <!-- 滑块验证组件 - 不直接显示，通过方法调用 -->
        <Verify @success="success" :captchaType="'blockPuzzle'" :imgSize="{ width: '330px', height: '155px' }"
            ref="verify"></Verify>
    </view>
</template>

<script>
import { getStoreDetail } from '@/api/store';
import { createPay, findFriends } from '@/api/order';
import { login } from '@/api/public';
import Verify from '@/components/verify/verify.vue';
// import register from '@/api/user';
import {
    registerVerify,
    register
} from "@/api/user";
// 检查 login API 是否正确导入
// console.log('Imported API functions:', { getStoreDetail, createPay, findFriends, login });

export default {
    components: {
        Verify
    },
    data() {
        return {
            amount: '',
            id: 0,
            store: {},
            pay_type: 'routine', // 默认支付方式为微信支付
            mer_id: null,
            searchKeyword: '', // 搜索关键词
            searchDone: false, // 是否完成搜索
            friendFound: false, // 是否找到好友
            friendInfo: {}, // 好友信息
            friendSelected: false, // 是否已选择好友
            account: '',
            // 注册相关数据
            showRegister: false, // 初始状态不显示注册弹窗
            verifyCode: '', // 验证码
            codeSending: false, // 是否正在发送验证码
            countdown: 60, // 验证码倒计时
            timer: null, // 计时器

            // 滑块验证相关
            verifyPassed: false, // 是否通过滑块验证
            verifyToken: '', // 验证成功后的token
            pvRatio: 0.5
        }
    },
    onLoad(options) {
        console.log(options);
        this.id = options.id;
        if (options.pvRatio) {
            this.pvRatio = options.pvRatio;
        }
    },
    mounted() {
        this.getStore();
    },
    beforeDestroy() {
        // 清除计时器
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    },
    methods: {
        // 搜索好友
        search() {
            if (this.searchKeyword.length !== 11) {
                uni.showToast({
                    title: '请输入正确格式的手机号',
                    icon: 'none'
                });
                return;
            }

            // 显示加载提示
            uni.showLoading({
                title: '搜索中...'
            });

            let phone = this.searchKeyword;

            // 直接使用正确的参数格式调用API
            findFriends(phone).then(res => {
                // 隐藏加载提示
                uni.hideLoading();

                // 标记搜索已完成
                this.searchDone = true;

                console.log('搜索结果：', res);
                console.log('完整返回结构:', JSON.stringify(res));

                // 灵活处理不同的返回格式
                let userData = null;

                // 尝试从各种可能的数据结构中提取用户数据
                if (res.data) {
                    if (Array.isArray(res.data) && res.data.length > 0) {
                        userData = res.data[0];
                    } else if (typeof res.data === 'object') {
                        userData = res.data;
                    }
                }
                // 直接使用返回结果
                else if (typeof res === 'object') {
                    userData = res;
                }

                console.log('提取的用户数据:', userData);

                // 确认是否找到有效用户数据
                if (userData && (userData.id || userData.uid || userData.user_id)) {
                    const userId = userData.id || userData.uid || userData.user_id;

                    // 确保friendInfo包含所有需要的字段
                    this.friendInfo = {
                        id: userId,
                        uid: userData.uid || userId,
                        nickname: userData.nickname || userData.name || '未设置昵称',
                        phone: userData.phone || userData.mobile || phone,
                        avatar: userData.avatar || userData.headerImg || '/static/default-avatar.png'
                    };
                    this.account = userData.phone
                    this.friendFound = true;
                    console.log('找到用户信息:', this.friendInfo);

                    // 设置商户ID
                    this.mer_id = this.friendInfo.uid;

                    uni.showToast({
                        title: '已找到该用户',
                        icon: 'success'
                    });
                } else {
                    // 未找到有效用户数据
                    this.friendFound = false;
                    this.friendInfo = {};

                    console.log('未找到匹配的用户');

                    // uni.showToast({
                    //     title: '未找到该用户',
                    //     icon: 'none'
                    // });
                }
            }).catch(err => {
                // 隐藏加载提示
                uni.hideLoading();

                // 标记搜索已完成，但未找到好友
                this.searchDone = true;
                this.friendFound = false;

                // console.error('搜索失败：', err);

                // 显示错误提示
                // uni.showToast({
                //     title: '搜索失败，请稍后再试',
                //     icon: 'none'
                // });
            });
        },

        // 显示注册弹窗
        showRegisterPopup() {
            this.showRegister = true;
            this.verifyCode = '';
        },

        // 关闭注册弹窗
        closeRegisterPopup() {
            this.showRegister = false;
            this.verifyCode = '';

            // 清除计时器
            if (this.timer) {
                clearInterval(this.timer);
                this.timer = null;
                this.codeSending = false;
                this.countdown = 60;
            }
        },

        // 处理验证码验证
        handleVerify() {
            if (this.codeSending) return;

            // 验证手机号
            if (!this.searchKeyword) {
                uni.showToast({
                    title: '请输入手机号码',
                    icon: 'none'
                });
                return;
            }

            if (!/^1(3|4|5|7|8|9|6)\d{9}$/i.test(this.searchKeyword)) {
                uni.showToast({
                    title: '请输入正确的手机号码',
                    icon: 'none'
                });
                return;
            }

            // 显示滑块验证
            this.$refs.verify.show();
        },

        success(data) {
            this.$refs.verify.hide();
            this.code(data);
        },

        async code(data) {
            let that = this;
            that.account = that.searchKeyword;
            if (!that.account) return that.$util.Tips({
                title: '请输入手机号码'
            });
            if (!/^1(3|4|5|7|8|9|6)\d{9}$/i.test(that.account)) return that.$util.Tips({
                title: '请输入正确的手机号码'
            });

            // 设置发送中状态
            that.codeSending = true;
            that.countdown = 60;

            // if (that.formItem == 2) that.type = "register";
            await registerVerify({
                phone: that.account,
                type: 'login',
                key: that.keyCode,
                // code: that.codeVal,
                toke: data.token,
                captchaType: 'blockPuzzle',
                captchaVerification: data.captchaVerification
            })
                .then(res => {
                    that.$util.Tips({
                        title: res.message
                    });
                    // that.sendCode();
                    const handleSendSuccess = () => {
                        uni.showToast({
                            title: '验证码已发送',
                            icon: 'success'
                        });

                        // 开始倒计时
                        that.timer = setInterval(() => {
                            if (that.countdown > 1) {
                                that.countdown--;
                            } else {
                                clearInterval(that.timer);
                                that.timer = null;
                                that.codeSending = false;
                            }
                        }, 1000);
                    };
                    handleSendSuccess();
                })
                .catch(res => {
                    // 发送失败时重置状态
                    that.codeSending = false;
                    that.$util.Tips({
                        title: res
                    });
                });
        },

        // 确认注册
        confirmRegister() {
            if (!this.verifyCode) {
                uni.showToast({
                    title: '请输入验证码',
                    icon: 'none'
                });
                return;
            }

            // 显示加载中
            uni.showLoading({
                title: '注册中...'
            });

            const data = {
                phone: this.account,
                sms_code: this.verifyCode,
                pwd: '123456',
                spread: this.id  // 推广人ID
            };

            console.log('调用register API进行注册，参数:', data);

            register(data).then(res => {
                uni.hideLoading();
                console.log('注册成功:', res);

                this.closeRegisterPopup();
                uni.showToast({
                    title: '注册成功',
                    icon: 'success',
                    duration: 2000
                });

                // 注册成功后重新搜索该用户以获取完整信息
                setTimeout(() => {
                    this.search();
                }, 1000);
            }).catch(err => {
                uni.hideLoading();
                console.error('注册失败:', err);

                uni.showToast({
                    title: err.message || '注册失败，请稍后再试',
                    icon: 'none',
                    duration: 2000
                });
            });
        },

        switchAccount() {
            let id = this.id;
            uni.navigateTo({
                url: `/pages/store/life/lifePay?id=${id}`
            });
        },
        getStore() {
            getStoreDetail(this.id).then(res => {
                this.store = res.data;
                if (this.pvRatio) {
                    this.store.commission_rate = this.pvRatio;
                }
            });
        },
        goPay() {
            if (!this.amount) {
                uni.showToast({
                    title: '请输入金额',
                    icon: 'none'
                });
                return;
            }
            if (!this.pay_type) {
                uni.showToast({
                    title: '请选择支付方式',
                    icon: 'none'
                });
                return;
            }


            createPay({
                money: money,
                mer_id: this.id,
                pay_type: this.pay_type,
                is_app: 1,
                // mer_id: this.mer_id
                user_deduction: this.use_amount

            })

                .then(res => {
                    console.log('支付接口返回数据：', res);
                    // 确保返回数据结构和你预期的一致
                    console.log(res.data);
                    const currentId = this.id;
                    // 假设返回数据结构为 res.data.result.config
                    if (res.data.result && res.data.result.config) {
                        let config = res.data.result.config;
                        uni.requestPayment({
                            provider: 'wxpay',
                            timeStamp: String(config.timestamp),   // 转换为字符串格式
                            nonceStr: config.nonceStr,             // 随机字符串
                            package: config.package,               // 订单详情扩展字符串，如 "prepay_id=xxx"
                            signType: config.signType,             // 签名算法，一般为 "MD5"
                            paySign: config.paySign,               // 支付签名
                            success: function (res) {
                                console.log('支付成功：', res);
                                // 支付成功后返回上一页
                                uni.showToast({
                                    title: '支付成功',
                                    icon: 'success'
                                });
                                setTimeout(() => {
                                    uni.redirectTo({
                                        url: `/pages/store/life/merchant?id=${currentId}`
                                    })
                                }, 1000)

                            },
                            fail: function (err) {
                                console.error('支付失败：', err);
                                uni.showToast({
                                    title: err.errMsg || '支付失败',
                                    icon: 'none'
                                });
                                // 支付失败后返回上一页
                                setTimeout(() => {
                                    uni.redirectTo({
                                        url: `/pages/store/life/merchant?id=${currentId}`
                                    })
                                }, 2000);

                            }
                        });
                    } else if (res.data.result) {
                        console.log('支付成功：', res);
                        uni.showToast({
                            title: '支付成功',
                            icon: 'success'
                        });
                        setTimeout(() => {
                            uni.redirectTo({
                                url: `/pages/store/life/merchant?id=${currentId}`
                            })
                        }, 2000);
                    }

                    else {
                        console.error('支付参数不存在或数据结构不对：', res);
                        uni.showToast({
                            title: res.message || '支付参数错误',
                            icon: 'none'
                        });
                        // 参数错误也返回上一页
                        uni.navigateTo({
                            url: `/pages/store/life/merchant?id=${currentId}`
                        })
                    }
                })
                .catch(err => {
                    console.log('创建支付订单失败：', err);
                    uni.showToast({
                        title: err.message || '创建订单失败',
                        icon: 'none'
                    });
                    // 创建订单失败也返回上一页
                    uni.navigateTo({
                        url: `/pages/store/life/merchant?id=${currentId}`
                    })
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
    position: relative;
}

/* 店铺信息区域 */
.store-info {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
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

/* 搜索区域 */
.search {
    margin-bottom: 30rpx;
}

.search-box {
    display: flex;
    flex-direction: row;
    align-items: center;
}

.search-input {
    flex: 1;
    background-color: #f5f5f5;
    border-radius: 10rpx;
    padding: 10rpx 20rpx;
    margin-right: 20rpx;
    display: flex;
    align-items: center;
}

.search-icon {
    font-size: 28rpx;
    margin-right: 10rpx;
    /* 移除了背景图片样式 */
    /* background-image: url('/static/icons/search.png');
       background-size: contain; */
}

.search-button {
    width: 140rpx;
    height: 80rpx;
    line-height: 80rpx;
    font-size: 30rpx;
    border-radius: 10rpx;
    background-color: #19afff;
    color: #ffffff;
    text-align: center;
    padding: 0;
}

/* 搜索结果区域 */
.search-result {
    margin-bottom: 30rpx;
    background-color: #f9f9f9;
    border-radius: 10rpx;
    padding: 20rpx;
}

.friend-info {
    display: flex;
    flex-direction: row;
    align-items: center;
}

.friend-avatar {
    width: 100rpx;
    height: 100rpx;
    border-radius: 50%;
    background-color: #eee;
    margin-right: 20rpx;
}

.friend-detail {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.friend-name {
    font-size: 30rpx;
    color: #333;
    font-weight: bold;
    margin-bottom: 10rpx;
}

.friend-phone {
    font-size: 26rpx;
    color: #666;
}

.no-friend {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30rpx 0;
}

.no-friend-text {
    font-size: 28rpx;
    color: #666;
    margin-bottom: 20rpx;
}

.register-btn {
    width: 200rpx;
    height: 70rpx;
    line-height: 70rpx;
    font-size: 28rpx;
    border-radius: 35rpx;
    background-color: #19afff;
    color: #ffffff;
    text-align: center;
    padding: 0;
}

.friendBox {
    display: flex;
    justify-content: space-between;
    margin: 20rpx 0;
}

.friendBox .tofied {
    color: #19afff;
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
}

.input text {
    font-size: 60rpx;
    font-weight: bold;
}

.input input {
    width: 400rpx;
    height: 94rpx;
    text-align: center;
    font-size: 60rpx;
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
}

.myself {
    margin: 30rpx;
    text-align: center;
    font-size: 26rpx;
    color: #19afff;
}

/* 注册弹窗样式 */
.mask {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 100;
}

.register-popup {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 600rpx;
    background-color: #fff;
    border-radius: 20rpx;
    z-index: 101;
    overflow: hidden;
    padding: 30rpx;
}

.register-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;
}

.register-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
}

.register-close {
    font-size: 48rpx;
    color: #999;
    padding: 0 20rpx;
}

.register-content {
    margin-bottom: 40rpx;
}

.form-item {
    margin-bottom: 30rpx;
}

.form-label {
    display: block;
    font-size: 28rpx;
    color: #333;
    margin-bottom: 15rpx;
}

.form-input {
    width: 100%;
    height: 80rpx;
    background-color: #f5f5f5;
    border-radius: 10rpx;
    padding: 0 20rpx;
    font-size: 28rpx;
    box-sizing: border-box;
}

.verify-container {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.verify-code-box {
    display: flex;
    align-items: center;
}

.code-input {
    flex: 1;
    margin-right: 20rpx;
}

.send-code-btn {
    width: 200rpx;
    height: 80rpx;
    line-height: 80rpx;
    font-size: 24rpx;
    border-radius: 10rpx;
    background-color: #19afff;
    color: #ffffff;
    text-align: center;
    padding: 0;
}

.send-code-btn[disabled] {
    background-color: #ccc;
}

.register-confirm-btn {
    width: 100%;
    height: 90rpx;
    line-height: 90rpx;
    font-size: 32rpx;
    border-radius: 45rpx;
    background-color: #19afff;
    color: #ffffff;
    text-align: center;
}

.register-confirm-btn[disabled] {
    background-color: #ccc;
}
</style>
