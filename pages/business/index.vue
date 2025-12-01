<template>
  <view class="merchant-container">
    <view class="herader-bg"></view>
    <!-- 顶部信息栏 -->
    <view class="header-bar">
      <view class="merchant-title">
        <text class="title">{{ userInfo.nickname }}</text>
        <view class="subtitle">商务工号：<text>{{ userInfo.uid }}</text></view>
        <view class="subtitle">当前职位：<text>{{ userInfo.group.group_name }}</text></view>
        <view class="subtitle"> 手机号：<text>{{ userInfo.phone }}</text></view>
      </view>
      <!-- <view class="commission-area">
        <view class="commission-text" @click="goBrokerageRecord">
          <text class="commission-label">当前佣金</text>
          <text class="commission-value">¥{{ userInfo.brokerage_price || '0.00' }}</text>
          <text class="view-record">查看记录 ></text>
        </view>
        <view class="withdraw-btn" @click="goWithdraw">立即提现</view>
      </view> -->
      <view class="avatar-area">
        <img :src="userInfo.avatar" alt="">
      </view>
    </view>
    <!-- 商务佣金 -->
    <view class="brokerage-info">
      <view class="brokerage-left">
        <view class="brokerage-title">
          <text class="iconfont icon-wallet"></text>
          <text>当前佣金</text>
        </view>
        <view class="brokerage-amount" @click="goBrokerageRecord">
          <text class="amount-prefix">¥</text>
          <text class="amount-value">{{ userInfo.brokerage_price || '0.00' }}</text>
          <view class="record-link">
            <text>查看记录</text>
            <text class="iconfont icon-right">></text>
          </view>
        </view>

        <!-- 累计提现金额 -->
        <view class="total-withdraw" @click="goWithdrawRecord">
          <text class="withdraw-label">累计提现金额：</text>
          <text class="withdraw-value">¥{{ userInfo.total_extract || '0.00' }}</text>
          <view class="record-link small">
            <text>查看记录</text>
            <text class="iconfont icon-right">></text>
          </view>
        </view>
      </view>
      <view class="brokerage-right">
        <button class="withdraw-button" @click="goWithdraw">
          <text class="iconfont icon-cash"></text>
          <text>立即提现</text>
        </button>
      </view>
    </view>
    <!-- 商户信息卡片 -->
    <view class="merchant-card">
      <view class="card-title">{{ userInfo.nickname }}的店铺</view>

      <view class="stats-row">
        <view class="stat-item">
          <view class="stat-label">当前店铺总数</view>
          <view class="stat-value highlight">{{ userInfo.merchant_count || 0 }}</view>
        </view>

        <!-- <view class="activity-circle">
          <view class="circle-inner">
            <text class="circle-percent">{{ userInfo.group ? userInfo.group.extension : '0.0' }}%</text>
            <text class="circle-label">活跃度指标</text>
          </view>
        </view> -->
      </view>

      <!-- <view class="stats-row">
          <view class="stat-item">
            <view class="stat-label">{{ currentMonth }}月活跃店铺数</view>
            <view class="stat-value highlight">{{ userInfo.merchant_count || 0 }}</view>
          </view>
        </view> -->

      <view class="action-button" @click="checkStores">
        <text>查看关联店铺</text>
      </view>
    </view>

    <!-- 常用功能 -->
    <view class="function">
      <view class="function-title">常用功能</view>
      <view class="function-grid">
        <view class="function-item" v-if="userInfo.group_id == 2" @click="navigateTo('/pages/users/user_info/index')">
          <image class="function-icon" :src="domain + '/static/img/user.png'" mode="aspectFit"></image>
          <text class="function-name">个人信息</text>
        </view>
        <view class="function-item" v-if="userInfo.group_id == 7">
          <image class="function-icon" :src="domain + '/static/img/user.png'" mode="aspectFit"></image>
          <text class="function-name">我的服务代理</text>
        </view>
        <view class="function-item" v-if="userInfo.group_id == 3 || userInfo.group_id == 10">
          <image class="function-icon" :src="domain + '/static/img/user.png'" mode="aspectFit"></image>
          <text class="function-name">我的代理</text>
        </view>
        <view class="function-item">
          <image class="function-icon" :src="domain + '/static/img/gou.png'" mode="aspectFit"></image>
          <text class="function-name">认证信息</text>
        </view>


        <view class="function-item">
          <image class="function-icon" :src="domain + '/static/img/msg.png'" mode="aspectFit"></image>
          <text class="function-name">消息中心</text>
          <!-- <view class="badge" v-if="hasNotification"></view> -->
        </view>

      </view>
    </view>
    <!-- 个人业绩龙虎榜 -->
    <!-- <view class="info-card">
      <view class="card-header">
        <text class="card-title">个人业绩龙虎榜</text>
        <view class="view-more" @click="goRanking">
          <text>查看详情</text>
          <text class="iconfont icon-right">></text>
        </view>
      </view>

      <view class="ranking-list">
        <view class="ranking-item" v-for="(item, index) in rankingList.slice(0, 5)" :key="index"
          :class="{ 'zebra-stripe': index % 2 === 1 }">
          <view class="ranking-number"
            :class="{ 'top-one': index === 0, 'top-two': index === 1, 'top-three': index === 2 }">{{ index + 1 }}</view>
          <view class="ranking-info">
            <view class="ranking-name">{{ item.nickname }}</view>
            <view class="ranking-group">{{ item.group ? item.group.group_name : '未知' }}</view>
          </view>
          <view class="ranking-count">{{ item.merchant_count || 0 }}</view>
        </view>

        <view class="no-data" v-if="rankingList.length === 0">
          <text>暂无排名数据</text>
        </view>
      </view>
    </view> -->

    <!-- 下级列表 -->
    <view class="info-card">
      <view class="card-header">
        <text class="card-title">下级列表</text>
        <view class="view-more" @click="goSubordinateList" v-if="subordinateList.length > 5">
          <text>查看更多</text>
          <text class="iconfont icon-right">></text>
        </view>
      </view>

      <view class="subordinate-list">
        <view class="subordinate-item" v-for="(item, index) in subordinateList.slice(0, 5)" :key="index"
          :class="{ 'zebra-stripe': index % 2 === 1 }">
          <view class="subordinate-avatar">
            <image :src="item.avatar || '/static/images/avatar-default.png'" mode="aspectFill"></image>
          </view>
          <view class="subordinate-info">
            <view class="subordinate-name">{{ item.nickname }}</view>
            <view class="subordinate-group">{{ item.group ? item.group.group_name : '未知' }}</view>
          </view>
          <view class="subordinate-count">
            <text>{{ item.merchant_count || 0 }}</text>
            <text class="count-label">店铺数</text>
          </view>
        </view>

        <view class="view-more-btn" v-if="subordinateList.length > 5" @click="goSubordinateList">
          <text>查看更多</text>
          <text class="iconfont icon-right">></text>
        </view>

        <view class="no-data" v-if="subordinateList.length === 0">
          <text>暂无下级数据</text>
        </view>
      </view>
    </view>

  </view>
</template>

<script>
import { getBusiness, getRanking, getSubordinateList } from "@/api/merchant";
import { HTTP_REQUEST_URL } from '@/config/app';

export default {
  data() {
    return {
      userInfo: {},
      hasNotification: true,
      currentMonth: new Date().getMonth() + 1,
      rankingList: [], // 龙虎榜数据
      subordinateList: [], // 下级列表数据
      domain: HTTP_REQUEST_URL
    };
  },

  onLoad() {
    this.getUserInfo();
    this.getRankingList(); // 获取龙虎榜数据
    this.getSubordinateData(); // 获取下级列表数据
  },

  methods: {
    // 获取用户信息
    getUserInfo() {
      uni.showLoading({
        title: '加载中'
      });

      getBusiness().then(res => {
        console.log('获取商务人员信息成功:', res);
        if (res.data) {
          this.userInfo = res.data;
        }
      }).catch(err => {
        console.error('获取商务人员信息失败:', err);
        uni.showToast({
          title: '获取信息失败',
          icon: 'none'
        });
      }).finally(() => {
        uni.hideLoading();
      });
    },

    // 跳转到佣金记录页面
    goBrokerageRecord() {
      uni.navigateTo({
        url: '/pages/users/user_spread_money/index?type=2'
      });
    },

    // 跳转到提现页面
    goWithdraw() {
      uni.navigateTo({
        url: '/pages/users/user_cash/index'
      });
    },
    navigateTo(url) {
      uni.navigateTo({
        url: url
      });
    },
    goRanking() {
      console.log('前往龙虎榜');

      uni.navigateTo({
        url: '/pages/business/stores/ranking'
      });
    },
    // 获取龙虎榜数据
    getRankingList() {
      uni.showLoading({
        title: '加载中'
      });

      getRanking().then(res => {
        console.log('获取龙虎榜数据成功:', res);
        if (res.status === 200 && res.data && res.data.list) {
          this.rankingList = res.data.list;
        }
      }).catch(err => {
        console.error('获取龙虎榜数据失败:', err);
        uni.showToast({
          title: '获取排名数据失败',
          icon: 'none'
        });
      }).finally(() => {
        uni.hideLoading();
      });
    },
    // 新增：跳转到提现记录页面
    goWithdrawRecord() {
      uni.navigateTo({
        url: '/pages/users/user_spread_money/index?type=1'
      });
    },
    // 查看关联店铺
    checkStores() {
      uni.navigateTo({
        url: '/pages/business/stores/index'
      });
    },

    // 获取下级列表数据
    getSubordinateData() {
      uni.showLoading({
        title: '加载中'
      });

      getSubordinateList().then(res => {
        console.log('获取下级列表数据成功:', res);
        if (res.status === 200 && res.data) {
          this.subordinateList = res.data.list || [];
        }
      }).catch(err => {
        console.error('获取下级列表数据失败:', err);
        uni.showToast({
          title: '获取下级数据失败',
          icon: 'none'
        });
      }).finally(() => {
        uni.hideLoading();
      });
    },

    // 前往下级列表页面
    goSubordinateList() {
      uni.navigateTo({
        url: '/pages/business/stores/subordinate'
      });
    },

    // 查看关联店铺
    checkStores() {
      uni.navigateTo({
        url: '/pages/business/stores/index'
      });
    },

  }
};
</script>

<style lang="scss" scoped>
.merchant-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 120rpx;
}

.herader-bg {
  background-color: #39cd90;
  height: 100rpx;
  width: 100%;
}

.header-bar {
  // background: linear-gradient(to right, #2ecc71, #1abc9c);
  background-color: white;
  width: 90%;
  height: 280rpx;
  padding: 20rpx 30rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #333;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
  border-radius: 20rpx;
  margin: 0 auto;
  margin-top: -50rpx;

  .merchant-title {
    display: flex;
    flex-direction: column;

    .title {
      margin-bottom: 10rpx;
      font-size: 36rpx;
      font-weight: bold;

    }

    text {
      color: #333;
    }

    .subtitle {
      font-size: 30rpx;
      opacity: 0.8;
      margin-top: 10rpx;

      text {
        color: #000000;
        font-size: 32rpx;
        font-weight: 500;
      }
    }
  }

  .commission-area {
    display: flex;
    flex-direction: column;
    align-items: flex-end;

    .commission-text {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      margin-bottom: 15rpx;
      position: relative;

      .commission-label {
        font-size: 24rpx;
        opacity: 0.9;
      }

      .commission-value {
        font-size: 40rpx;
        font-weight: bold;
        margin-top: 5rpx;
      }

      .view-record {
        font-size: 22rpx;
        opacity: 0.8;
        margin-top: 5rpx;
        text-decoration: underline;
      }
    }

    .withdraw-btn {
      background-color: #fff;
      color: #2ecc71;
      padding: 12rpx 30rpx;
      border-radius: 30rpx;
      font-size: 26rpx;
      font-weight: bold;
      box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.1);
      transition: all 0.3s;

      &:active {
        transform: scale(0.95);
        opacity: 0.9;
      }
    }
  }

  .avatar-area {
    width: 130rpx;
    height: 130rpx;
    border-radius: 50%;
    border: #27ae60 solid 4rpx;

    img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
    }

  }
}

.brokerage-info {
  background: linear-gradient(135deg, #ffffff, #f8f8f8);
  margin: 30rpx;
  border-radius: 20rpx;
  padding: 30rpx;
  box-shadow: 0 10rpx 25rpx rgba(0, 0, 0, 0.06);
  transform: translateY(-10rpx);
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 8rpx;
    height: 100%;
    background: linear-gradient(to bottom, #39cd90, #2ecc71);
    border-radius: 4rpx;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -60rpx;
    right: -60rpx;
    width: 200rpx;
    height: 200rpx;
    background: radial-gradient(circle, rgba(57, 205, 144, 0.1) 0%, rgba(255, 255, 255, 0) 70%);
    border-radius: 50%;
    z-index: 1;
  }

  .brokerage-left {
    flex: 1;
    z-index: 2;

    .brokerage-title {
      display: flex;
      align-items: center;
      margin-bottom: 15rpx;

      .iconfont {
        color: #39cd90;
        font-size: 36rpx;
        margin-right: 10rpx;
      }

      text {
        color: #666;
        font-size: 28rpx;
        font-weight: 500;
      }
    }

    .brokerage-amount {
      display: flex;
      align-items: baseline;
      margin-bottom: 15rpx;
      transition: all 0.3s;

      &:active {
        transform: scale(0.98);
      }

      .amount-prefix {
        color: #333;
        font-size: 32rpx;
        font-weight: bold;
        margin-right: 4rpx;
      }

      .amount-value {
        color: #ff6b00;
        font-size: 52rpx;
        font-weight: bold;
        margin-right: 20rpx;
        text-shadow: 0 2rpx 4rpx rgba(255, 107, 0, 0.1);
        font-family: 'DIN Alternate', Arial, sans-serif;
      }

      .record-link {
        display: flex;
        align-items: center;
        background-color: rgba(57, 205, 144, 0.1);
        padding: 6rpx 16rpx;
        border-radius: 30rpx;
        transition: all 0.3s;

        &:active {
          background-color: rgba(57, 205, 144, 0.2);
        }

        text {
          color: #39cd90;
          font-size: 22rpx;
        }

        .iconfont {
          font-size: 20rpx;
          margin-left: 4rpx;
        }
      }
    }

    .total-withdraw {
      display: flex;
      align-items: center;
      margin-top: 40rpx;
      font-size: 28rpx;
      transition: all 0.3s;

      &:active {
        transform: scale(0.98);
      }

      .withdraw-label {
        color: #666;
      }

      .withdraw-value {
        color: #333;
        font-weight: bold;
        margin: 0 10rpx;
        font-family: 'DIN Alternate', Arial, sans-serif;
      }

      .record-link.small {
        display: flex;
        align-items: center;
        background-color: rgba(57, 205, 144, 0.1);
        padding: 4rpx 12rpx;
        border-radius: 20rpx;
        transition: all 0.3s;

        &:active {
          background-color: rgba(57, 205, 144, 0.2);
        }

        text {
          color: #39cd90;
          font-size: 24rpx;
        }

        .iconfont {
          font-size: 18rpx;
          margin-left: 4rpx;
        }
      }
    }
  }

  .brokerage-right {
    z-index: 2;

    .withdraw-button {
      background: linear-gradient(to right, #39cd90, #2ecc71);
      color: #fff;
      padding: 16rpx 30rpx;
      border-radius: 40rpx;
      font-size: 28rpx;
      font-weight: 500;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8rpx 15rpx rgba(46, 204, 113, 0.25);
      transition: all 0.3s;
      border: none;
      position: relative;
      overflow: hidden;

      &::after {
        border: none;
      }

      &::before {
        content: '';
        position: absolute;
        top: -10rpx;
        left: -10rpx;
        right: -10rpx;
        bottom: -10rpx;
        background: linear-gradient(45deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0));
        transform: scale(0);
        transition: transform 0.5s;
        border-radius: 50%;
      }

      &:active {
        transform: scale(0.95);
        box-shadow: 0 4rpx 8rpx rgba(46, 204, 113, 0.2);

        &::before {
          transform: scale(1);
        }
      }

      .iconfont {
        margin-right: 8rpx;
        font-size: 30rpx;
      }
    }
  }
}

.merchant-card {
  background-color: #fff;
  margin: 30rpx;
  border-radius: 16rpx;
  padding: 30rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
  transform: translateY(-10rpx);

  .card-title {
    font-size: 32rpx;
    font-weight: bold;
    margin-bottom: 30rpx;
    color: #333;
    position: relative;
    padding-left: 20rpx;

    &:before {
      content: '';
      position: absolute;
      left: 0;
      top: 6rpx;
      height: 30rpx;
      width: 6rpx;
      background-color: #2ecc71;
      border-radius: 3rpx;
    }
  }

  .stats-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;

    .stat-item {
      .stat-label {
        font-size: 26rpx;
        color: #666;
        margin-bottom: 10rpx;
      }

      .stat-value {
        font-size: 28rpx;
        color: #333;

        &.highlight {
          font-size: 48rpx;
          font-weight: bold;
          color: #ff6b00;
          text-shadow: 0 2rpx 4rpx rgba(255, 107, 0, 0.2);
        }
      }
    }

    .activity-circle {
      width: 160rpx;
      height: 160rpx;
      border-radius: 50%;
      background: conic-gradient(#4285f4 0% 100%, #e0e0e0 100% 100%);
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: 0 4rpx 12rpx rgba(66, 133, 244, 0.2);

      .circle-inner {
        width: 140rpx;
        height: 140rpx;
        border-radius: 50%;
        background-color: #fff;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        .circle-percent {
          font-size: 32rpx;
          font-weight: bold;
          color: #ff6b00;
        }

        .circle-label {
          font-size: 20rpx;
          color: #666;
          margin-top: 6rpx;
        }
      }
    }
  }

  .action-button {
    background-color: #2ecc71;
    color: #fff;
    text-align: center;
    padding: 20rpx 0;
    border-radius: 8rpx;
    font-size: 28rpx;
    box-shadow: 0 4rpx 8rpx rgba(46, 204, 113, 0.2);
    transition: all 0.3s;

    &:active {
      transform: scale(0.98);
      background-color: #27ae60;
    }
  }
}

.info-card {
  background-color: #fff;
  margin: 30rpx;
  border-radius: 16rpx;
  padding: 30rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;
    border-bottom: 1rpx solid #f0f0f0;
    padding-bottom: 15rpx;

    .card-title {
      font-size: 30rpx;
      font-weight: bold;
      color: #333;
      position: relative;
      padding-left: 20rpx;

      &:before {
        content: '';
        position: absolute;
        left: 0;
        top: 6rpx;
        height: 30rpx;
        width: 6rpx;
        background-color: #2ecc71;
        border-radius: 3rpx;
      }
    }

    .view-more {
      display: flex;
      align-items: center;
      font-size: 24rpx;
      color: #2ecc71;

      .iconfont {
        margin-left: 6rpx;
      }
    }
  }
}

// 龙虎榜样式
.ranking-list {
  margin-top: 20rpx;
}

.ranking-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  background-color: #fff;
  transition: all 0.3s;

  &:hover {
    background-color: #f9f9f9;
  }
}

.ranking-item:last-child {
  border-bottom: none;
}

.ranking-number {
  width: 60rpx;
  height: 60rpx;
  background-color: #f5f5f5;
  color: #666;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 28rpx;
  font-weight: bold;
  margin-right: 20rpx;
}

.ranking-number.top-one {
  background-color: #ff6b00;
  color: #fff;
  box-shadow: 0 4rpx 8rpx rgba(255, 107, 0, 0.3);
}

.ranking-number.top-two {
  background-color: #ff9500;
  color: #fff;
  box-shadow: 0 4rpx 8rpx rgba(255, 149, 0, 0.3);
}

.ranking-number.top-three {
  background-color: #ffb700;
  color: #fff;
  box-shadow: 0 4rpx 8rpx rgba(255, 183, 0, 0.3);
}

.ranking-info {
  flex: 1;
}

.ranking-name {
  font-size: 28rpx;
  color: #333;
  font-weight: bold;
}

.ranking-group {
  font-size: 24rpx;
  color: #999;
  margin-top: 6rpx;
}

.ranking-count {
  font-size: 32rpx;
  color: #ff6b00;
  font-weight: bold;
}

.no-data {
  text-align: center;
  padding: 40rpx 0;
  color: #999;
  font-size: 28rpx;
}

// 下级列表样式
.subordinate-list {
  margin-top: 20rpx;
}

.subordinate-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  background-color: #fff;
  transition: all 0.3s;

  &:hover {
    background-color: #f9f9f9;
  }
}

.subordinate-item:last-child {
  border-bottom: none;
}

.subordinate-avatar {
  width: 80rpx;
  height: 80rpx;
  margin-right: 20rpx;

  image {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    border: 1rpx solid #f0f0f0;
    box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.1);
  }
}

.subordinate-info {
  flex: 1;
}

.subordinate-name {
  font-size: 28rpx;
  color: #333;
  font-weight: bold;
}

.subordinate-group {
  font-size: 24rpx;
  color: #999;
  margin-top: 6rpx;
}

.subordinate-count {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 32rpx;
  color: #ff6b00;
  font-weight: bold;

  .count-label {
    font-size: 22rpx;
    color: #999;
    font-weight: normal;
    margin-top: 4rpx;
  }
}

.view-more-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20rpx 0;
  color: #2ecc71;
  font-size: 26rpx;
  transition: all 0.3s;

  &:active {
    opacity: 0.8;
  }

  .iconfont {
    margin-left: 6rpx;
  }
}

.function {
  background-color: #fff;
  margin: 30rpx;
  border-radius: 16rpx;
  padding: 30rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);

  .function-title {
    font-size: 32rpx;
    font-weight: bold;
    margin-bottom: 30rpx;
    color: #333;
    position: relative;
    padding-left: 20rpx;

    &:before {
      content: '';
      position: absolute;
      left: 0;
      top: 6rpx;
      height: 30rpx;
      width: 6rpx;
      background-color: #2ecc71;
      border-radius: 3rpx;
    }
  }

  .function-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
  }

  .function-item {
    width: 33.33%;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;

    .function-icon {
      width: 60rpx;
      height: 60rpx;
      // margin-bottom: 16rpx;
    }

    .function-name {
      font-size: 26rpx;
      color: #333;
    }

    .badge {
      position: absolute;
      top: -6rpx;
      right: 50rpx;
      width: 16rpx;
      height: 16rpx;
      background-color: #ff4d4f;
      border-radius: 50%;
    }
  }
}
</style>