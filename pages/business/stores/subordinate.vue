<template>
  <view class="subordinate-container">
    <!-- 页面标题 -->
    <!-- <view class="page-header">
      <view class="page-title">下级列表</view>
    </view> -->
    
    <!-- 下级列表 -->
    <view class="subordinate-list" v-if="subordinateList.length > 0">
      <view class="subordinate-item" v-for="(item, index) in subordinateList" :key="index"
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
      
      <!-- 加载更多区域 -->
      <view class="load-more" v-if="hasMore">
        <text v-if="isLoading">加载中...</text>
        <text v-else @click="loadMore">点击加载更多</text>
      </view>
      <view class="no-more" v-else>
        <text>没有更多数据了</text>
      </view>
    </view>
    
    <!-- 空状态 -->
    <view class="empty-state" v-else>
      <image src="/static/images/empty-data.png" mode="aspectFit"></image>
      <text>暂无下级数据</text>
    </view>
  </view>
</template>

<script>
import { getSubordinateList } from "@/api/merchant";

export default {
  data() {
    return {
      subordinateList: [], // 下级列表数据
      page: 1, // 当前页码
      limit: 10, // 每页数量
      total: 0, // 总数量
      hasMore: false, // 是否有更多数据
      isLoading: false // 是否正在加载
    };
  },
  computed: {
    // 计算是否还有更多数据
    hasMoreData() {
      return this.subordinateList.length < this.total;
    }
  },
  onLoad() {
    // 初始加载数据
    this.getList();
  },
  // 监听页面滚动到底部
  onReachBottom() {
    if (this.hasMore && !this.isLoading) {
      this.loadMore();
    }
  },
  // 下拉刷新
  onPullDownRefresh() {
    this.page = 1;
    this.subordinateList = [];
    this.getList().then(() => {
      uni.stopPullDownRefresh();
    });
  },
  methods: {
    // 获取下级列表
    async getList() {
      try {
        this.isLoading = true;
        uni.showLoading({
          title: '加载中'
        });
        
        const params = {
          page: this.page,
          limit: this.limit
        };
        
        const res = await getSubordinateList(params);
        
        if (res.status === 200) {
          // 如果是第一页，则替换数据，否则追加数据
          if (this.page === 1) {
            this.subordinateList = res.data.list || [];
          } else {
            this.subordinateList = [...this.subordinateList, ...(res.data.list || [])];
          }
          
          // 更新总数和是否有更多数据
          this.total = res.data.total || 0;
          this.hasMore = this.subordinateList.length < this.total;
        } else {
          uni.showToast({
            title: res.msg || '获取数据失败',
            icon: 'none'
          });
        }
      } catch (error) {
        console.error('获取下级列表失败:', error);
        uni.showToast({
          title: '获取数据失败',
          icon: 'none'
        });
      } finally {
        this.isLoading = false;
        uni.hideLoading();
      }
    },
    
    // 加载更多数据
    loadMore() {
      if (this.isLoading || !this.hasMore) return;
      
      this.page++;
      this.getList();
    }
  }
};
</script>

<style lang="scss" scoped>
.subordinate-container {
  padding: 30rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.page-header {
  margin-bottom: 30rpx;
  
  .page-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
  }
}

.subordinate-list {
  background-color: #fff;
  border-radius: 12rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.subordinate-item {
  display: flex;
  align-items: center;
  padding: 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
  
  &.zebra-stripe {
    background-color: #f9f9f9;
  }
  
  &:last-child {
    border-bottom: none;
  }
}

.subordinate-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 20rpx;
  
  image {
    width: 100%;
    height: 100%;
  }
}

.subordinate-info {
  flex: 1;
  
  .subordinate-name {
    font-size: 28rpx;
    color: #333;
    font-weight: 500;
    margin-bottom: 6rpx;
  }
  
  .subordinate-group {
    font-size: 24rpx;
    color: #999;
  }
}

.subordinate-count {
  display: flex;
  flex-direction: column;
  align-items: center;
  
  text {
    font-size: 32rpx;
    color: #ff6b00;
    font-weight: bold;
  }
  
  .count-label {
    font-size: 22rpx;
    color: #999;
    font-weight: normal;
    margin-top: 4rpx;
  }
}

.load-more, .no-more {
  text-align: center;
  padding: 30rpx 0;
  color: #999;
  font-size: 26rpx;
}

.load-more text {
  display: inline-block;
  padding: 10rpx 30rpx;
  background-color: #f5f5f5;
  border-radius: 30rpx;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 0;
  
  image {
    width: 200rpx;
    height: 200rpx;
    margin-bottom: 20rpx;
  }
  
  text {
    font-size: 28rpx;
    color: #999;
  }
}
</style>