<template>
  <view class="stores-container">
    <!-- 店铺列表 -->
    <view class="store-list">
      <view class="store-item" v-for="(item, index) in storeList" :key="index" @click="goStoreDetail(item)">
        <view class="store-avatar">
          <image :src="item.mer_avatar || '/static/images/store-default.png'" mode="aspectFill"></image>
        </view>
        <view class="store-info">
          <view class="store-name">
            <text>{{ item.mer_name }}</text>
            <!-- <view class="store-tag" v-if="item.is_best">精选</view> -->
          </view>
          <view class="store-meta">
            <view class="meta-item">
              <text class="label">类型：</text>
              <text class="value">{{ item.merchantType ? item.merchantType.type_name : '未知' }}</text>
            </view>
            <view class="meta-item">
              <text class="label">分类：</text>
              <text class="value">{{ item.merchantCategory ? item.merchantCategory.category_name : '未知' }}</text>
            </view>
          </view>
          <view class="store-address">
            <text class="label">地址：</text>
            <text class="value">{{ item.mer_address || '暂无地址' }}</text>
          </view>
          <view class="store-contact">
            <text class="label">联系人：</text>
            <text class="value">{{ item.real_name }} {{ item.mer_phone }}</text>
          </view>
          <view class="store-time">
            <text class="label">创建时间：</text>
            <text class="value">{{ item.create_time }}</text>
          </view>
        </view>
        <!-- <view class="store-actions">
          <view class="action-btn call" @click.stop="callStore(item.mer_phone)">
            <text class="iconfont icon-phone"></text>
          </view>
          <view class="action-btn message" @click.stop="messageStore(item)">
            <text class="iconfont icon-message"></text>
          </view>
        </view> -->
      </view>
      
      <!-- 空状态 -->
      <view class="empty-state" v-if="storeList.length === 0 && !loading">
        <image src="/static/images/empty-store.png" mode="aspectFit"></image>
        <text>暂无店铺数据</text>
      </view>
    </view>
    
    <!-- 加载更多 -->
    <view class="load-more" v-if="storeList.length > 0">
      <text v-if="loading">加载中...</text>
      <text v-else-if="hasMore">上拉加载更多</text>
      <text v-else>没有更多数据了</text>
    </view>
  </view>
</template>

<script>
import { getStoreList } from '@/api/merchant';

export default {
  data() {
    return {
      searchKeyword: '',
      storeList: [],
      page: 1,
      limit: 10,
      total: 0,
      loading: false,
      hasMore: true
    };
  },
  computed: {
    // 是否还有更多数据
    hasMoreData() {
      return this.storeList.length < this.total;
    }
  },
  onLoad() {
    this.getStores();
  },
  onPullDownRefresh() {
    this.refreshData();
  },
  onReachBottom() {
    if (this.hasMore && !this.loading) {
      this.loadMore();
    }
  },
  methods: {
    // 获取店铺列表
    getStores() {
      this.loading = true;
      
      getStoreList({
        page: this.page,
        limit: this.limit,
        keyword: this.searchKeyword
      }).then(res => {
        if (res.data) {
          if (this.page === 1) {
            this.storeList = res.data.list || [];
          } else {
            this.storeList = [...this.storeList, ...(res.data.list || [])];
          }
          
          this.total = res.data.count || 0;
          this.hasMore = this.storeList.length < this.total;
        }
      }).catch(err => {
        console.error('获取店铺列表失败:', err);
        uni.showToast({
          title: '获取店铺列表失败',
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
      this.storeList = [];
      this.getStores();
    },
    
    // 加载更多
    loadMore() {
      if (this.hasMore) {
        this.page++;
        this.getStores();
      }
    },
    
    // 搜索店铺
    searchStores() {
      this.refreshData();
    },
    
    // 显示筛选
    showFilter() {
      uni.showToast({
        title: '筛选功能开发中',
        icon: 'none'
      });
    },
    
    // 前往店铺详情
    goStoreDetail(item) {
      uni.navigateTo({
        url: `/pages/business/store_detail/index?mer_id=${item.mer_id}`
      });
    },
    
    // 拨打电话
    callStore(phone) {
      if (phone) {
        uni.makePhoneCall({
          phoneNumber: phone
        });
      } else {
        uni.showToast({
          title: '电话号码不存在',
          icon: 'none'
        });
      }
    },
    
    // 发送消息
    messageStore(item) {
      uni.navigateTo({
        url: `/pages/chat/index?mer_id=${item.mer_id}&name=${encodeURIComponent(item.mer_name)}`
      });
    },
    
    // 新增店铺
    addStore() {
      uni.navigateTo({
        url: '/pages/business/store_add/index'
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.stores-container {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding: 20rpx;
}

.store-list {
  .store-item {
    display: flex;
    background-color: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
    position: relative;
    transition: all 0.3s;
    align-items: center;
    
    &:active {
      transform: scale(0.98);
      opacity: 0.9;
    }
    
    .store-avatar {
      width: 200rpx;
      height: 200rpx;
      margin-right: 24rpx;
      
      image {
        width: 100%;
        height: 100%;
        border-radius: 12rpx;
        border: 1rpx solid #f0f0f0;
      }
    }
    
    .store-info {
      flex: 1;
      
      .store-name {
        display: flex;
        align-items: center;
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 16rpx;
        
        .store-tag {
          margin-left: 12rpx;
          font-size: 20rpx;
          color: #fff;
          background: linear-gradient(to right, #ff9500, #ff6b00);
          padding: 2rpx 12rpx;
          border-radius: 20rpx;
          font-weight: normal;
        }
      }
      
      .store-meta {
        display: flex;
        flex-wrap: wrap;
        margin-bottom: 10rpx;
        
        .meta-item {
          font-size: 24rpx;
          color: #666;
          margin-right: 20rpx;
          margin-bottom: 6rpx;
          
          .label {
            color: #999;
          }
          
          .value {
            color: #666;
          }
        }
      }
      
      .store-address, .store-contact, .store-time {
        font-size: 24rpx;
        color: #666;
        margin-top: 10rpx;
        display: flex;
        
        .label {
          color: #999;
          min-width: 90rpx;
        }
        
        .value {
          flex: 1;
          color: #666;
        }
      }
      
      .store-address {
        .value {
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow: hidden;
        }
      }
    }
    
    .store-actions {
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      margin-left: 20rpx;
      
      .action-btn {
        width: 70rpx;
        height: 70rpx;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 16rpx;
        box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
        transition: all 0.2s;
        
        &:active {
          transform: scale(0.9);
        }
        
        .iconfont {
          font-size: 36rpx;
        }
        
        &.call {
          background: linear-gradient(to bottom right, #4facfe, #00f2fe);
          color: #fff;
        }
        
        &.message {
          background: linear-gradient(to bottom right, #43e97b, #38f9d7);
          color: #fff;
        }
      }
    }
  }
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

.load-more {
  text-align: center;
  padding: 30rpx 0;
  font-size: 24rpx;
  color: #999;
  letter-spacing: 2rpx;
}
</style>