<template>
    <view class="qrcode-list-container">

        <!-- 积分比例列表 -->
        <view class="ratio-list">
            <view class="ratio-item" v-for="(item, index) in ratioList" :key="index" :class="{'default-item': index === 0}">
                <view class="ratio-info">
                    <view class="ratio-label">积分比例</view>
                    <view class="ratio-value">{{ item.commission_rate }}%</view>
                </view>
                
                <!-- 非第一项才显示开关 -->
                <view class="ratio-switch" v-if="index !== 0">
                    <switch 
                        :checked="item.status == 1" 
                        @change="(e) => toggleDefault(e, item)"
                        color="#FFC107"
                    />
                    <text class="switch-label">是否开启</text>
                </view>
                
                <!-- 第一项显示默认标记 -->
                <view class="default-tag" v-if="index === 0">
                    <text>默认比例</text>
                </view>
                
                
                <!-- 操作菜单 -->
                <view class="ratio-actions" v-if="showActionMenu && currentActionIndex === index && index !== 0">
                    <view class="action-menu">
                        <view class="action-item edit" @click="editRatio(item)">
                            <text class="iconfont icon-edit"></text>
                            <text>修改</text>
                        </view>
                        <view class="action-item delete" @click="deleteRatio(item)">
                            <text class="iconfont icon-delete"></text>
                            <text>删除</text>
                        </view>
                    </view>
                </view>
                
                <!-- 更多按钮，非第一项才显示 -->
                <view class="more-btn" @click="showActions(index)" v-if="index !== 0">
                    <text class="iconfont icon-more">...</text>
                </view>
            </view>
        </view>
        
        <!-- 添加比例按钮 -->
        <view class="add-btn" @click="showAddModal">
            添加比例
        </view>
        
        <!-- 添加/编辑比例弹窗 -->
        <uni-popup ref="popup" type="center">
            <view class="popup-content">
                <view class="popup-title">{{ isEdit ? '编辑积分比例' : '添加积分比例' }}</view>
                <view class="form-item">
                    <text class="label">积分比例(%)</text>
                    <input  type="number" min="1" step="1" v-model="formData.commission_rate" placeholder="请输入积分比例" />
                </view>
                <view class="popup-btns">
                    <button class="cancel-btn" @click="closePopup">取消</button>
                    <button class="confirm-btn" @click="saveRatio">确定</button>
                </view>
            </view>
        </uni-popup>
    </view>
</template>

<script>
import { getQrcodeList, addQrcode, updateQrcod, deleteQrcod, openQrcod } from '@/api/store';

export default {
    data() {
        return {
            mer_id: 0,
            ratioList: [],
            isEdit: false,
            formData: {
                commission_rate: '',
                is_default: false
            },
            currentEditId: null,
            showActionMenu: false,
            currentActionIndex: -1
        }
    },
    onLoad(options) {
        this.mer_id = options.mer_id || 0;
        this.getRatioList();
    },
    methods: {
        // 返回上一页
        goBack() {
            uni.navigateBack();
        },
        
        // 获取积分比例列表
        getRatioList() {
            uni.showLoading({
                title: '加载中...'
            });
            
            getQrcodeList(this.mer_id).then(res => {
                if (res.status === 200 && res.data) {
                    this.ratioList = res.data.map(item => {
                        return {
                            ...item,
                            is_default: item.is_default || false
                        };
                    });
                }
            }).catch(err => {
                console.error('获取积分比例列表失败', err);
                uni.showToast({
                    title: '获取列表失败',
                    icon: 'none'
                });
            }).finally(() => {
                uni.hideLoading();
            });
        },
        
        // 显示操作菜单
        showActions(index) {
            // 第一项不允许操作
            if (index === 0) return;
            
            if (this.showActionMenu && this.currentActionIndex === index) {
                this.showActionMenu = false;
                this.currentActionIndex = -1;
            } else {
                this.showActionMenu = true;
                this.currentActionIndex = index;
            }
        },
        
        // 设置默认比例
        toggleDefault(e, item) {
            // 第一项不允许操作
            if (this.ratioList.indexOf(item) === 0) return;
            
            const isChecked = e.detail.value;
            const newStatus = isChecked ? 1 : 0; // 1表示开启，0表示关闭
            
            // 调用开启/关闭接口
            openQrcod({
                id: item.wechat_qrcode_id,
                status: newStatus
            }).then(res => {
                if (res.status === 200) {
                    // 更新当前项的状态
                    item.status = newStatus;
                    
                    // 如果是开启状态，则更新默认状态
                    if (isChecked) {
                        this.ratioList.forEach((ratio, index) => {
                            // 跳过第一项
                            if (index !== 0) {
                                ratio.is_default = ratio.wechat_qrcode_id === item.wechat_qrcode_id;
                            }
                        });
                    }
                    
                    uni.showToast({
                        title: isChecked ? '开启成功' : '关闭成功',
                        icon: 'success'
                    });
                } else {
                    uni.hideLoading();
                    uni.showToast({
                        title: res.message || '操作失败',
                        icon: 'none'
                    });
                }
            }).catch(err => {
                uni.hideLoading();
                console.error('设置状态失败', err);
                uni.showToast({
                    title: '操作失败',
                    icon: 'none'
                });
            });
        },
        
        // 显示添加弹窗
        showAddModal() {
            this.isEdit = false;
            this.formData = {
                commission_rate: '',
                is_default: false
            };
            this.currentEditId = null;
            this.$refs.popup.open();
        },
        
        // 显示编辑弹窗
        editRatio(item) {
            // 第一项不允许操作
            if (this.ratioList.indexOf(item) === 0) return;
            
            this.isEdit = true;
            this.formData = {
                commission_rate: item.commission_rate || '',
                is_default: item.is_default || false,
                wechat_qrcode_id: item.wechat_qrcode_id
            };
            this.currentEditId = item.wechat_qrcode_id;
            this.$refs.popup.open();
            this.showActionMenu = false;
        },
        
        // 关闭弹窗
        closePopup() {
            this.$refs.popup.close();
        },
        
        // 保存积分比例
        saveRatio() {
            // 表单验证
            if (!this.formData.commission_rate) {
                uni.showToast({
                    title: '请输入积分比例',
                    icon: 'none'
                });
                return;
            }
            
            uni.showLoading({ // 在操作开始前显示loading
                title: this.isEdit ? '保存中...' : '添加中...'
            });
           
            // 根据是编辑还是新增调用不同接口
            const apiCall = this.isEdit 
                ? updateQrcod({
                    mer_id: this.mer_id,
                    ratio: this.formData.commission_rate,
                    id: this.currentEditId
                })
                : addQrcode({
                    mer_id: this.mer_id,
                    ratio: this.formData.commission_rate
                });
                
            apiCall.then(res => {
                uni.hideLoading(); // 在显示Toast前隐藏loading
                if (res.status === 200) {
                    setTimeout(() => { // 使用setTimeout确保Toast显示
                        uni.showToast({
                            title: this.isEdit ? '编辑成功' : '添加成功',
                            icon: 'success'
                        });
                    }, 100);
                    this.closePopup();
                    this.getRatioList(); // 刷新列表
                } else {
                    setTimeout(() => { // 使用setTimeout确保Toast显示
                        uni.showToast({
                            title: res.message || '操作失败',
                            icon: 'none'
                        });
                    }, 100);
                }
            }).catch(err => {
                uni.hideLoading(); // 在显示Toast前隐藏loading
                console.error('保存积分比例失败', err);
                setTimeout(() => { // 使用setTimeout确保Toast显示
                    uni.showToast({
                        title: err ||' 保存失败', // 显示更具体的错误信息
                        icon: 'none'
                    });
                }, 100);
            }); // 移除了 finally块 或者确保finally块中不调用uni.hideLoading()
        },
        
        // 删除积分比例
        deleteRatio(item) {
            // 第一项不允许操作
            if (this.ratioList.indexOf(item) === 0) return;
            
            uni.showModal({
                title: '提示',
                content: '确定要删除该积分比例吗？',
                success: (modalRes) => { // success回调参数名建议用 modalRes 避免与API响应的res混淆
                    if (modalRes.confirm) {
                        uni.showLoading({ // 在操作开始前显示loading
                            title: '删除中...'
                        });
                        
                        deleteQrcod({id:item.wechat_qrcode_id}).then(res => {
                            uni.hideLoading(); // 在显示Toast前隐藏loading
                            if (res.status === 200) {
                                setTimeout(() => { // 使用setTimeout确保Toast显示
                                    uni.showToast({
                                        title: '删除成功',
                                        icon: 'success'
                                    });
                                }, 100);
                                this.getRatioList(); // 刷新列表
                            } else {
                                setTimeout(() => { // 使用setTimeout确保Toast显示
                                    uni.showToast({
                                        title: res.message || '删除失败',
                                        icon: 'none'
                                    });
                                }, 100);
                            }
                        }).catch(err => {
                            uni.hideLoading(); // 在显示Toast前隐藏loading
                            console.error('删除积分比例失败', err);
                            setTimeout(() => { // 使用setTimeout确保Toast显示
                                uni.showToast({
                                    title: (err && err.message) || '删除失败', // 显示更具体的错误信息
                                    icon: 'none'
                                });
                            }, 100);
                        }).finally(() => {
                            // this.showActionMenu = false; // 可以在这里关闭，或者在uni.showModal的success回调末尾关闭
                        });
                    }
                    // 无论用户是否确认删除，都关闭action menu
                    this.showActionMenu = false; 
                }
            });
        }
    }
}
</script>

<style lang="scss" scoped>
.qrcode-list-container {
    padding: 20rpx;
    background-color: #f5f5f5;
    min-height: 100vh;
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 88rpx;
    margin-bottom: 30rpx;
}

.back-btn {
    width: 60rpx;
    height: 60rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.title {
    font-size: 32rpx;
    font-weight: bold;
}

.placeholder {
    width: 60rpx;
}

.ratio-list {
    margin-bottom: 120rpx;
}

.ratio-item {
    background-color: #fff;
    border-radius: 12rpx;
    padding: 30rpx 20rpx;
    margin-bottom: 20rpx;
    position: relative;
}

.ratio-info {
    display: flex;
    align-items: center;
    margin-bottom: 20rpx;
}

.ratio-label {
    font-size: 28rpx;
    color: #333;
    margin-right: 10rpx;
}

.ratio-value {
    font-size: 40rpx;
    font-weight: bold;
    color: #333;
}

.ratio-switch {
    display: flex;
    align-items: center;
}

.switch-label {
    font-size: 26rpx;
    color: #666;
    margin-left: 10rpx;
}

.ratio-tip {
    font-size: 24rpx;
    color: #ff3b30;
    margin-top: 10rpx;
}

.more-btn {
    position: absolute;
    top: 20rpx;
    right: 20rpx;
    width: 60rpx;
    height: 60rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    .iconfont {
        font-size: 48rpx;
        // color: #999;
    }
}

.ratio-actions {
    position: absolute;
    top: 80rpx;
    right: 20rpx;
    z-index: 10;
}

.action-menu {
    background-color: #fff;
    border-radius: 8rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
    overflow: hidden;
    width: 160rpx;
}

.action-item {
    display: flex;
    align-items: center;
    padding: 20rpx;
    font-size: 26rpx;
}

.action-item.edit {
    border-bottom: 1rpx solid #eee;
}

.action-item .iconfont {
    margin-right: 10rpx;
    font-size: 28rpx;
}

.action-item.edit {
    color: #007aff;
}

.action-item.delete {
    color: #ff3b30;
}

.add-btn {
    position: fixed;
    bottom: 40rpx;
    left: 50%;
    transform: translateX(-50%);
    background-color: #FFC107;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 90%;
    height: 80rpx;
    border-radius: 8rpx;
    font-size: 30rpx;
}

/* 弹窗样式 */
.popup-content {
    background-color: #fff;
    border-radius: 12rpx;
    width: 600rpx;
    padding: 30rpx;
}

.popup-title {
    font-size: 32rpx;
    font-weight: bold;
    text-align: center;
    margin-bottom: 30rpx;
}

.form-item {
    margin-bottom: 20rpx;
}

.label {
    font-size: 28rpx;
    margin-bottom: 10rpx;
    display: block;
}

input {
    border: 1rpx solid #ddd;
    height: 70rpx;
    border-radius: 6rpx;
    padding: 0 20rpx;
    font-size: 28rpx;
}

.popup-btns {
    display: flex;
    justify-content: space-between;
    margin-top: 30rpx;
}

.cancel-btn, .confirm-btn {
    width: 45%;
    height: 80rpx;
    line-height: 80rpx;
    text-align: center;
    border-radius: 6rpx;
    font-size: 28rpx;
}

.cancel-btn {
    background-color: #f5f5f5;
    color: #333;
}

.confirm-btn {
    background-color: #FFC107;
    color: #fff;
}
.default-item {
    border: 2rpx solid #FFC107;
    position: relative;
}

.default-tag {
    position: absolute;
    top: 0;
    right: 0;
    background-color: #FFC107;
    color: #fff;
    font-size: 24rpx;
    padding: 6rpx 12rpx;
    border-radius: 0 12rpx 0 12rpx;
}
</style>