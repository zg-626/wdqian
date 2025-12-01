<template>
  <view class="ranking-container">
    <!-- <view class="page-header">
      <view class="page-title">个人业绩龙虎榜</view>
    </view> -->
    
    <!-- 排名列表 -->
    <view class="ranking-list">
      <view class="ranking-item" v-for="(item, index) in rankingList" :key="index" :class="{'zebra-stripe': index % 2 === 1}">
        <view class="ranking-number" :class="{'top-one': index === 0, 'top-two': index === 1, 'top-three': index === 2}">{{ index + 1 }}</view>
        <view class="ranking-avatar">
          <image :src="item.avatar || '/static/images/avatar-default.png'" mode="aspectFill"></image>
        </view>
        <view class="ranking-info">
          <view class="ranking-name">{{ item.nickname }}</view>
          <view class="ranking-group">{{ item.group ? item.group.group_name : '未知' }}</view>
        </view>
        <view class="ranking-stats">
          <view class="stats-item">
            <text class="stats-value">{{ item.merchant_count || 0 }}</text>
            <text class="stats-label">邀请店铺数</text>
          </view>
        </view>
      </view>
      
      <!-- 空状态 -->
      <view class="empty-state" v-if="rankingList.length === 0 && !loading">
        <image src="/static/images/empty-data.png" mode="aspectFit"></image>
        <text>暂无排名数据</text>
      </view>
      
      <!-- 加载更多 -->
      <view class="load-more" v-if="hasMore && !loading">
        <view class="load-more-btn" @click="loadMore">加载更多</view>
      </view>
      
      <!-- 没有更多数据 -->
      <view class="no-more" v-if="!hasMore && rankingList.length > 0 && !loading">
        <text>没有更多数据了</text>
      </view>
    </view>
    
    <!-- 加载状态 -->
    <view class="loading-state" v-if="loading">
      <text>数据加载中...</text>
    </view>
  </view>
</template>

<script>
import { getRanking } from '@/api/merchant';

export default {
  data() {
    return {
      rankingList: [],
      loading: false,
      page: 1,           // 当前页码
      limit: 10,         // 每页数量
      total: 0,          // 总数据量
      hasMore: false     // 是否有更多数据
    };
  },
  onLoad() {
    this.getRankingData();
  },
  onPullDownRefresh() {
    this.refreshData();
  },
  // 添加上拉触底事件
  onReachBottom() {
    if (this.hasMore && !this.loading) {
      this.loadMore();
    }
  },
  methods: {
    // 获取排名数据
    getRankingData() {
      this.loading = true;
      
      // 添加分页参数
      const params = {
        page: this.page,
        limit: this.limit,
        sort: 'merchant_count DESC'
      };
      
      getRanking(params).then(res => {
        console.log('获取龙虎榜数据成功:', res);
        if (res.status === 200 && res.data) {
          // 如果是第一页，直接替换数据
          if (this.page === 1) {
            this.rankingList = res.data.list || [];
          } else {
            // 否则追加数据
            this.rankingList = [...this.rankingList, ...(res.data.list || [])];
          }
          
          // 更新总数和是否有更多数据
          this.total = res.data.total || 0;
          this.hasMore = this.rankingList.length < this.total;
        }
      }).catch(err => {
        console.error('获取龙虎榜数据失败:', err);
        uni.showToast({
          title: '获取排名数据失败',
          icon: 'none'
        });
      }).finally(() => {
        this.loading = false;
        uni.stopPullDownRefresh();
      });
    },
    
    // 刷新数据
    refreshData() {
      this.page = 1;
      this.rankingList = [];
      this.getRankingData();
    },
    
    // 加载更多
    loadMore() {
      if (this.loading || !this.hasMore) return;
      this.page++;
      this.getRankingData();
    }
  }
};
</script>

<style lang="scss" scoped>
.ranking-container {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding: 20rpx;
}

.page-header {
  padding: 30rpx 0;
  text-align: center;
}

.page-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.ranking-list {
  padding: 20rpx 0;
}

.ranking-item {
  display: flex;
  align-items: center;
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.ranking-item.zebra-stripe {
  background-color: #f9f9f9;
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
}

.ranking-number.top-two {
  background-color: #ff9500;
  color: #fff;
}

.ranking-number.top-three {
  background-color: #ffb700;
  color: #fff;
}

.ranking-avatar {
  width: 80rpx;
  height: 80rpx;
  margin-right: 20rpx;
  
  image {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    border: 1rpx solid #f0f0f0;
  }
}

.ranking-info {
  flex: 1;
}

.ranking-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 6rpx;
}

.ranking-group {
  font-size: 24rpx;
  color: #999;
}

.ranking-stats {
  display: flex;
  align-items: center;
}

.stats-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-left: 20rpx;
}

.stats-value {
  font-size: 32rpx;
  color: #ff6b00;
  font-weight: bold;
}

.stats-label {
  font-size: 22rpx;
  color: #999;
  margin-top: 4rpx;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 120rpx 0;
  
  image {
    width: 240rpx;
    height: 240rpx;
    margin-bottom: 30rpx;
    opacity: 0.8;
  }
  
  text {
    font-size: 28rpx;
    color: #999;
    letter-spacing: 2rpx;
  }
}

.loading-state {
  text-align: center;
  padding: 30rpx 0;
  font-size: 28rpx;
  color: #999;
}

.load-more {
  text-align: center;
  padding: 30rpx 0;
}

.load-more-btn {
  display: inline-block;
  padding: 15rpx 40rpx;
  background-color: #f5f5f5;
  color: #666;
  font-size: 26rpx;
  border-radius: 30rpx;
}

.no-more {
  text-align: center;
  padding: 30rpx 0;
  font-size: 26rpx;
  color: #999;
}
</style>