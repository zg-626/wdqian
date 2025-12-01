<template>
    <view class="shop-apply-container">
        <scroll-view scroll-y :style="{ height: scrollHeight + 'px' }" class="scroll-container">
            <!-- 基础信息部分 -->
            <view class="info-section">
                <view class="section-header">
                    <view class="section-icon">
                        <u-icon name="home" color="#3c9cff" size="22"></u-icon>
                    </view>
                    <view class="section-title">基础信息</view>
                </view>

                <view class="form-item">
                    <text class="item-label required">商户邮箱</text>
                    <u-input v-model="formData.email" placeholder="请输入商户邮箱" border="bottom" :disabled="isViewMode" />
                </view>

                <view class="form-item">
                    <text class="item-label required">商户注册名称</text>
                    <u-input v-model="formData.mer_reg_name" placeholder="与营业执照名称一致，20字以内" border="bottom"
                        :disabled="isViewMode" />
                </view>

                <view class="form-item">
                    <text class="item-label required">商户类型</text>
                    <u-radio-group v-model="formData.merchant_type" placement="row" :disabled="isViewMode">
                        <u-radio activeColor="#3c9cff" label="小微商户" :name="0"></u-radio>
                        <u-radio activeColor="#3c9cff" label="企业" :name="1"></u-radio>
                    </u-radio-group>
                </view>

                <view class="form-item">
                    <text class="item-label required">商户名称</text>
                    <u-input v-model="formData.mer_name" placeholder="请输入商户名称" border="bottom" :disabled="isViewMode" />
                </view>

                <view class="form-item">
                    <text class="item-label required">商户详细地址</text>
                    <!-- @blur="getGeoLocation" -->
                    <u-input v-model="formData.mer_addr" placeholder="请输入商户详细地址" border="bottom"
                        :disabled="isViewMode" />
                </view>

                <view class="form-item" @click="showRegionPicker">
                    <text class="item-label required">所在地区</text>
                    <u-input v-model="formData.regionText" placeholder="请选择所在地区" border="bottom" disabled
                        :disabled="isViewMode" />
                </view>

                <view v-if="formData.merchant_type === 1">
                    <view class="form-item">
                        <text class="item-label required">营业执照号</text>
                        <u-input v-model="formData.mer_blis" placeholder="请输入营业执照号" border="bottom"
                            :disabled="isViewMode" />
                    </view>

                    <view class="form-item">
                        <text class="item-label required">营业执照有效期</text>
                        <view class="date-picker-group">
                            <view class="date-picker" border="bottom" @click="showDatePicker('license_start')">
                                {{ formData.license_dt_start || '开始日期' }}
                            </view>
                            <text class="date-separator">至</text>
                            <view class="date-picker" border="bottom" @click="showDatePicker('license_end')">
                                {{ formData.license_dt_end || '结束日期' }}
                            </view>
                        </view>
                    </view>
                </view>


                <view class="form-item">
                    <text class="item-label required">主营业务</text>
                    <u-input v-model="formData.B9" placeholder="请输入主营业务" border="bottom" :disabled="isViewMode" />
                </view>

                <!-- 添加MCC编码选择 -->
                <view class="form-item" @click="showMccPicker">
                    <text class="item-label required">商户类别</text>
                    <u-input v-model="formData.mcc_name" placeholder="请选择商户类别" border="bottom" disabled
                        :disabled="isViewMode" />
                </view>
            </view>

            <!-- 法人/联系人信息部分 -->
            <view class="info-section">
                <view class="section-header">
                    <view class="section-icon">
                        <u-icon name="account" color="#3c9cff" size="22"></u-icon>
                    </view>
                    <view class="section-title">法人/联系人信息</view>
                </view>

                <!-- <view class="form-item">
                    <text class="item-label required">是否法人进件</text>
                    <u-radio-group v-model="formData.is_legal_person" placement="row" :disabled="isViewMode">
                        <u-radio activeColor="#3c9cff" label="否" :name="0"></u-radio>
                        <u-radio activeColor="#3c9cff" label="是" :name="1"></u-radio>
                    </u-radio-group>
                </view> -->
                <!-- v-if="formData.is_legal_person === 1" -->
                <view>
                    <view class="form-item">
                        <text class="item-label required">法人姓名</text>
                        <u-input v-model="formData.lar_name" placeholder="请输入法人姓名" border="bottom"
                            :disabled="isViewMode" />
                    </view>

                    <view class="form-item">
                        <text class="item-label required">法人证件号码</text>
                        <u-input v-model="formData.lar_id_card" placeholder="请输入法人证件号码" border="bottom"
                            :disabled="isViewMode" />
                    </view>

                    <view class="form-item">
                        <text class="item-label required">法人证件有效期</text>
                        <view class="date-picker-group">
                            <view class="date-picker" border="bottom" disabled @click="showDatePicker('lar_id_start')">
                                <text>{{ formData.lar_id_card_start || '开始日期' }}</text>
                            </view>
                            <text class="date-separator">至</text>
                            <view class="date-picker" border="bottom" disabled @click="showDatePicker('lar_id_end')">
                                <text>{{ formData.lar_id_card_end || '结束日期' }}</text>
                            </view>
                        </view>
                    </view>
                </view>

                <view class="form-item">
                    <text class="item-label required">联系人姓名</text>
                    <u-input v-model="formData.B27" placeholder="请输入联系人姓名" border="bottom" :disabled="isViewMode" />
                </view>

                <view class="form-item">
                    <text class="item-label required">联系人手机号</text>
                    <u-input v-model="formData.B30" placeholder="请输入联系人手机号" border="bottom" :disabled="isViewMode" />
                </view>
            </view>

            <!-- 结算账户信息部分 -->
            <view class="info-section">
                <view class="section-header">
                    <view class="section-icon">
                        <u-icon name="rmb-circle" color="#3c9cff" size="22"></u-icon>
                    </view>
                    <view class="section-title">结算账户信息</view>
                </view>

                <view class="form-item" v-if="formData.merchant_type === 1">
                    <text class="item-label required">结算账户类型</text>
                    <u-radio-group v-model="formData.acct_type_code" placement="row" :disabled="isViewMode">
                        <u-radio activeColor="#3c9cff" label="对公" name="57"></u-radio>
                        <u-radio activeColor="#3c9cff" label="对私" name="58"></u-radio>
                    </u-radio-group>
                </view>

                <view class="form-item">
                    <text class="item-label required">结算人银行卡号</text>
                    <u-input v-model="formData.acct_no" placeholder="请输入结算人银行卡号" border="bottom"
                        :disabled="isViewMode" />
                </view>

                <view class="form-item">
                    <text class="item-label required">结算人账户名称</text>
                    <u-input v-model="formData.acct_name" placeholder="请输入结算人账户名称" border="bottom"
                        :disabled="isViewMode" />
                </view>

                <view class="form-item">
                    <text class="item-label required">结算人证件号码</text>
                    <u-input v-model="formData.acct_id_card" placeholder="请输入结算人证件号码" border="bottom"
                        :disabled="isViewMode" />
                </view>
                <view class="form-item">
                    <text class="item-label required">结算人证件有效期</text>
                    <view class="date-picker-group">
                        <view class="date-picker" border="bottom" disabled @click="showDatePicker('acct_id_start')">
                            <text>{{ formData.acct_id_dt_start || '开始日期' }}</text>
                        </view>
                        <view class="date-picker" border="bottom" disabled @click="showDatePicker('acct_id_end')">
                            <text>{{ formData.acct_id_dt_end || '结束日期' }}</text>
                        </view>
                    </view>
                </view>

                <view v-if="formData.acct_type_code == 57">
                    <view class="form-item" @click="showSettleRegionPicker">
                        <text class="item-label required">结算开户行地区</text>
                        <u-input v-model="formData.settleRegionText" placeholder="请选择结算开户行地区" border="bottom"
                            disabled />
                    </view>
                    <view class="form-item" v-if="formData.settle_city_code">
                        <text class="item-label">搜索银行</text>
                        <view class="search-box">
                            <u-input v-model="bankSearchKeyword" placeholder="输入银行名称关键词" border="bottom">
                                <u-icon slot="suffix" name="search" @click="searchBank"></u-icon>
                            </u-input>
                        </view>
                    </view>
                    <view class="form-item" @click="showBankPicker">
                        <text class="item-label required">开户行名称</text>
                        <u-input v-model="formData.branch_bank_name" placeholder="请选择开户行" border="bottom" disabled />
                    </view>

                    <view class="form-item">
                        <text class="item-label required">开户行号</text>
                        <u-input v-model="formData.branch_bank_no" placeholder="开户行号自动填充" border="bottom" disabled />
                    </view>

                    <view class="form-item">
                        <text class="item-label required">清算行号</text>
                        <u-input v-model="formData.clear_no" placeholder="清算行号自动填充" border="bottom" disabled />
                    </view>

                </view>
            </view>

            <!-- 文件上传部分 -->
            <view class="info-section">
                <view class="section-header">
                    <view class="section-icon">
                        <u-icon name="photo" color="#3c9cff" size="22"></u-icon>
                    </view>
                    <view class="section-title">文件上传</view>
                </view>

                <!-- 身份证正面 -->
                <view class="form-item">
                    <text class="item-label required">身份证正面</text>
                    <view class="upload-container">
                        <view class="upload">
                            <view class="pictrue" v-if="formData.z_idcard_img" @click="previewImage('z_idcard_img')">
                                <image :src="formData.z_idcard_img"></image>
                                <text class="iconfont icon-guanbi1" @click.stop="deleteImage('z_idcard_img')"></text>
                            </view>
                            <view class="pictrue acea-row row-center-wrapper row-column"
                                @click="uploadImage('z_idcard_img')" v-else>
                                <text class="iconfont icon-icon25201"></text>
                                <view class="tip">上传图片</view>
                            </view>
                        </view>
                    </view>
                </view>

                <!-- 身份证反面 -->
                <view class="form-item">
                    <text class="item-label required">身份证反面</text>
                    <view class="upload-container">
                        <view class="upload">
                            <view class="pictrue" v-if="formData.f_idcard_img" @click="previewImage('f_idcard_img')">
                                <image :src="formData.f_idcard_img"></image>
                                <text class="iconfont icon-guanbi1" @click.stop="deleteImage('f_idcard_img')"></text>
                            </view>
                            <view class="pictrue acea-row row-center-wrapper row-column"
                                @click="uploadImage('f_idcard_img')" v-else>
                                <text class="iconfont icon-icon25201"></text>
                                <view>上传图片</view>
                            </view>
                        </view>
                    </view>
                </view>

                <!-- 营业执照照片 -->
                <view class="form-item" v-if="formData.merchant_type == 1">
                    <text class="item-label required">营业执照照片</text>
                    <view class="upload-container">
                        <view class="upload">
                            <view class="pictrue" v-if="formData.license_pic_img"
                                @click="previewImage('license_pic_img')">
                                <image :src="formData.license_pic_img"></image>
                                <text class="iconfont icon-guanbi1" @click.stop="deleteImage('license_pic_img')"></text>
                            </view>
                            <view class="pictrue acea-row row-center-wrapper row-column"
                                @click="uploadImage('license_pic_img')" v-else>
                                <text class="iconfont icon-icon25201"></text>
                                <view>上传图片</view>
                            </view>
                        </view>
                    </view>
                </view>

                <!-- 银行卡照片 -->
                <view class="form-item">
                    <text class="item-label required">银行卡照片</text>
                    <view class="upload-container">
                        <view class="upload">
                            <view class="pictrue" v-if="formData.acct_img" @click="previewImage('acct_img')">
                                <image :src="formData.acct_img"></image>
                                <text class="iconfont icon-guanbi1" @click.stop="deleteImage('acct_img')"></text>
                            </view>
                            <view class="pictrue acea-row row-center-wrapper row-column"
                                @click="uploadImage('acct_img')" v-else>
                                <text class="iconfont icon-icon25201"></text>
                                <view>上传图片</view>
                            </view>
                        </view>
                    </view>
                </view>

                <!-- 入网协议 -->
                <view class="form-item">
                    <text class="item-label required">入网协议</text>
                    <view class="upload-container">
                        <view class="upload">
                            <view class="pictrue" v-if="formData.agree_ment_img"
                                @click="previewImage('agree_ment_img')">
                                <image :src="formData.agree_ment_img"></image>
                                <text class="iconfont icon-guanbi1" @click.stop="deleteImage('agree_ment_img')"></text>
                            </view>
                            <view class="pictrue acea-row row-center-wrapper row-column"
                                @click="uploadImage('agree_ment_img')" v-else>
                                <text class="iconfont icon-icon25201"></text>
                                <view>上传图片</view>
                            </view>
                        </view>
                    </view>
                </view>

                <!-- 开户许可证 -->
                <view class="form-item" v-if="formData.acct_type_code == 57">
                    <text class="item-label required">开户许可证</text>
                    <view class="upload-container">
                        <view class="upload">
                            <view class="pictrue" v-if="formData.openining_permit_img"
                                @click="previewImage('openining_permit_img')">
                                <image :src="formData.openining_permit_img"></image>
                                <text class="iconfont icon-guanbi1"
                                    @click.stop="deleteImage('openining_permit_img')"></text>
                            </view>
                            <view class="pictrue acea-row row-center-wrapper row-column"
                                @click="uploadImage('openining_permit_img')" v-else>
                                <text class="iconfont icon-icon25201"></text>
                                <view>上传图片</view>
                            </view>
                        </view>
                    </view>
                </view>

                <!-- 收银台照片 -->
                <view class="form-item">
                    <text class="item-label required">收银台照片</text>
                    <view class="upload-container">
                        <view class="upload">
                            <view class="pictrue" v-if="formData.checkstand_img"
                                @click="previewImage('checkstand_img')">
                                <image :src="formData.checkstand_img"></image>
                                <text class="iconfont icon-guanbi1" @click.stop="deleteImage('checkstand_img')"></text>
                            </view>
                            <view class="pictrue acea-row row-center-wrapper row-column"
                                @click="uploadImage('checkstand_img')" v-else>
                                <text class="iconfont icon-icon25201"></text>
                                <view>上传图片</view>
                            </view>
                        </view>
                    </view>
                </view>

                <!-- 门头照片 -->
                <view class="form-item">
                    <text class="item-label required">门头照片</text>
                    <view class="upload-container">
                        <view class="upload">
                            <view class="pictrue" v-if="formData.shop_outside_img"
                                @click="previewImage('shop_outside_img')">
                                <image :src="formData.shop_outside_img"></image>
                                <text class="iconfont icon-guanbi1"
                                    @click.stop="deleteImage('shop_outside_img')"></text>
                            </view>
                            <view class="pictrue acea-row row-center-wrapper row-column"
                                @click="uploadImage('shop_outside_img')" v-else>
                                <text class="iconfont icon-icon25201"></text>
                                <view>上传图片</view>
                            </view>
                        </view>
                    </view>
                </view>

                <!-- 店铺内部照片 -->
                <view class="form-item">
                    <text class="item-label required">店铺内部照片</text>
                    <view class="upload-container">
                        <view class="upload">
                            <view class="pictrue" v-if="formData.shop_inside_img"
                                @click="previewImage('shop_inside_img')">
                                <image :src="formData.shop_inside_img"></image>
                                <text class="iconfont icon-guanbi1" @click.stop="deleteImage('shop_inside_img')"></text>
                            </view>
                            <view class="pictrue acea-row row-center-wrapper row-column"
                                @click="uploadImage('shop_inside_img')" v-else>
                                <text class="iconfont icon-icon25201"></text>
                                <view>上传图片</view>
                            </view>
                        </view>
                    </view>
                </view>

                <!-- 结算人身份证人像面 -->
                <view class="form-item">
                    <text class="item-label required">结算人身份证人像面</text>
                    <view class="upload-container">
                        <view class="upload">
                            <view class="pictrue" v-if="formData.z_settle_img" @click="previewImage('z_settle_img')">
                                <image :src="formData.z_settle_img"></image>
                                <text class="iconfont icon-guanbi1" @click.stop="deleteImage('z_settle_img')"></text>
                            </view>
                            <view class="pictrue acea-row row-center-wrapper row-column"
                                @click="uploadImage('z_settle_img')" v-else>
                                <text class="iconfont icon-icon25201"></text>
                                <view>上传图片</view>
                            </view>
                        </view>
                    </view>
                </view>

                <!-- 结算人身份证反面照 -->
                <view class="form-item">
                    <text class="item-label required">结算人身份证反面照</text>
                    <view class="upload-container">
                        <view class="upload">
                            <view class="pictrue" v-if="formData.f_settle_img" @click="previewImage('f_settle_img')">
                                <image :src="formData.f_settle_img"></image>
                                <text class="iconfont icon-guanbi1" @click.stop="deleteImage('f_settle_img')"></text>
                            </view>
                            <view class="pictrue acea-row row-center-wrapper row-column"
                                @click="uploadImage('f_settle_img')" v-else>
                                <text class="iconfont icon-icon25201"></text>
                                <view>上传图片</view>
                            </view>
                        </view>
                    </view>
                </view>

                <!-- 法人授权函 -->
                <view class="form-item" v-if="formData.is_legal_person === 0">
                    <text class="item-label required">法人授权函</text>
                    <view class="upload-container">
                        <view class="upload">
                            <view class="pictrue" v-if="formData.legal_auth_img"
                                @click="previewImage('legal_auth_img')">
                                <image :src="formData.legal_auth_img"></image>
                                <text class="iconfont icon-guanbi1" @click.stop="deleteImage('legal_auth_img')"></text>
                            </view>
                            <view class="pictrue acea-row row-center-wrapper row-column"
                                @click="uploadImage('legal_auth_img')" v-else>
                                <text class="iconfont icon-icon25201"></text>
                                <view>上传图片</view>
                            </view>
                        </view>
                    </view>
                </view>
            </view>

            <view class="submit-section" v-if="submintBtn"> 
                <u-button type="primary" @click="submitForm"
                    :customStyle="{ backgroundColor: '#3c9cff', borderRadius: '40rpx' }">提交</u-button>
            </view>
        </scroll-view>

        <!-- 日期选择器 -->
        <u-datetime-picker :maxDate="4102415999000" :minDate="662659199000" :show="showDatePickerFlag"
            v-model="currentDate" mode="date" @confirm="confirmDate" @cancel="cancelDate"></u-datetime-picker>

        <!-- 地区选择器 -->
        <u-picker :defaultIndex="defaultIndex1" :show="showRegionPickerFlag" :columns="regionColumns"
            @confirm="confirmRegion" @cancel="cancelRegion" @change="columnChange" immediateChange></u-picker>

        <!-- 银行选择器 -->
        <u-picker :show="showBankPickerFlag" :columns="[bankList]" @confirm="confirmBank"
            @cancel="cancelBank"></u-picker>

        <!-- 结算地区选择器 -->
        <u-picker :show="showSettleRegionPickerFlag" :columns="settleRegionColumns" :defaultIndex="defaultIndex"
            @confirm="confirmSettleRegion" @cancel="cancelSettleRegion" @change="settleColumnChange"></u-picker>

        <!-- 商户MCC编码选择器 -->
        <u-picker :show="showMccPickerFlag" :columns="[mccParentList, mccChildList]" keyName="name" :defaultIndex ="mccdefaultIndex"
            @confirm="onMccConfirm" @cancel="showMccPickerFlag = false" @change="onMccColumnChange"></u-picker>
    </view>
</template>

<script>
import { lklOrganization, lklBankInfo, lklBankOrganization, create_second, getIntentionInfo, getMerClass } from '@/api/store'

export default {
    data() {
        return {
            scrollHeight: 0,
            isViewMode: false,
            submintBtn:true,
            formData: {
                // 基础信息
                email: "",
                mer_reg_name: "",
                merchant_type: 0,
                mer_name: "",
                mer_addr: "",
                province_code: "",
                city_code: "",
                county_code: "",
                mer_blis: "",
                license_dt_start: "",
                license_dt_end: "",
                latitude: "35.052904",
                longtude: "118.347356",
                longitude: "118.347356",

                B9: "",

                // 法人/联系人信息
                is_legal_person: 1,
                lar_name: "",
                lar_id_card: "",
                lar_id_card_start: "",
                lar_id_card_end: "",
                B27: "",
                B30: "",

                // 结算账户信息
                branch_bank_no: "",
                branch_bank_name: "",
                clear_no: "",
                settle_province_code: "",
                settle_province_name: "",
                settle_city_code: "",
                settle_city_name: "",
                acct_no: "",
                acct_name: "",
                acct_type_code: 58,
                acct_id_card: "",

                // 文件上传
                z_idcard_img: "",
                f_idcard_img: "",
                license_pic_img: "",
                acct_img: "",
                agree_ment_img: "",
                openining_permit_img: "",
                checkstand_img: "",
                shop_outside_img: "",
                shop_inside_img: "",
                z_settle_img: "",
                f_settle_img: "",
                legal_auth_img: "",
                acct_id_dt_start: "",
                acct_id_dt_end: "",
                mcc: "",
                mcc_name: "",
                // 辅助字段
                regionText: "",
                settleRegionText: ""
            },
            // MCC相关数据
            mccParentList: [], // 商户大类列表
            mccChildList: [], // 商户小类列表
            showMccPickerFlag: false, // MCC选择器显示标志
            mccdefaultIndex: [ 0, 0], // MCC选择器默认索引

            // 日期选择器
            showDatePickerFlag: false,
            currentDate: Number(new Date()),
            currentDateField: "",

            // 地区选择器
            showRegionPickerFlag: false,
            regionColumns: [[], [], []],
            regionLoading: false,
            provinceList: [],
            cityList: [],
            countyList: [],
            defaultIndex1: [0, 0, 0], // 默认选中索引

            // 银行选择相关
            showBankPickerFlag: false,
            bankList: [],
            bankInfoList: [], // 存储完整的银行信息对象
            bankSearchKeyword: "", // 银行搜索关键词


            // 结算地区选择器相关
            showSettleRegionPickerFlag: false,
            settleRegionColumns: [[], []], // 只需要两列：省和市
            settleProvinceList: [],
            settleCityList: [],
            defaultIndex: [0, 0], // 默认选中索引
        }
    },
    onLoad(options) {
        // 获取系统信息设置滚动区域高度
        this.setScrollHeight();
        // 获取银行列表
        // this.getBankList();
        // 商户信息
        if (options.mode === 'edit') {
            this.loadShopApplyDetail();
        } else if (options.mode === 'view') {
            console.log('查看模式');
            this.isViewMode = true; // 设置为查看模式
            this.loadShopApplyDetail();
            this.submintBtn = false;
        } else if (options.mode === 'failed') {
            this.isViewMode = true;
            this.loadShopApplyDetail();
            
        }
        this.loadShopApplyDetail();
        // Changed from getShopInfo
    },
    onReady() {
        // 页面渲染完成后再次设置高度，确保准确
        this.setScrollHeight();
    },
    onShow() {
        // 页面显示时再次设置高度，处理从其他页面返回的情况
        this.setScrollHeight();
    },
    mounted() {
        this.getProvinceList();
    },
    methods: {
        // 获取商户大类列表
        async getMccParentList() {
            try {
                const res = await getMerClass();
                if (res.status ==200) {
                    this.mccParentList = res.data;
                    // 默认加载第一个大类的小类列表
                    console.log(this.mccParentList);
                    
                    if (this.mccParentList.length > 0) {
                        
                        this.getMccChildList(this.mccParentList[0].code);
                    }
                } else {
                    this.$u.toast(res.msg || '获取商户大类失败');
                }
            } catch (error) {
                console.error('获取商户大类失败', error);
                this.$u.toast('获取商户大类失败');
            }
        },

        // 获取商户小类列表
        async getMccChildList(parentCode) {
            try {
                const res = await getMerClass({
                    parent_code: parentCode
                });
                if (res.status === 200) {
                    this.mccChildList = res.data;
                    
                } else {
                    this.$u.toast(res.msg || '获取商户小类失败');
                }
            } catch (error) {
                console.error('获取商户小类失败', error);
                this.$u.toast('获取商户小类失败');
                this.mccChildList = [];
            }
        },

        // 显示商户MCC编码选择器
        showMccPicker() {
            if (this.isViewMode) return;
            if (this.mccParentList.length === 0) {
                this.getMccParentList();
            }
            this.showMccPickerFlag = true;
        },

        // 商户MCC编码选择确认
        onMccConfirm(e) {
            const parentItem = e.value[0];
            const childItem = e.value[1];

            // 当选择大类变化时，更新小类列表
            if (this.mccParentList.findIndex(item => item.code === parentItem.code) !== this.mccParentList.findIndex(item => item.code === e.indexs[0])) {
                this.getMccChildList(parentItem.code);
                
            }

            // 设置MCC编码和名称
            this.formData.mcc = childItem.code; // 最终MCC编码使用小类的code
            this.formData.mcc_name = childItem.name; // 存储小类名称用于显示
            this.showMccPickerFlag = false;
        },

        // 选择器列变化处理
        onMccColumnChange(e) {
            if (e.columnIndex === 0) { // 第一列（大类）变化
                console.log(e.value);
                const parentCode = e.value[0].code;

                // const parentCode = this.mccParentList[e.value].code;
                // console.log(`parentCode: ${parentCode}`);
                
                this.getMccChildList(parentCode);
                this.mccdefaultIndex = [e.indexs[0], 0];
            }
        },
        async loadShopApplyDetail() { // 或者你实际加载数据的方法名
            try {
                uni.showLoading({ title: '加载中...' });
                // 调用 getIntentionInfo 获取详情，参数根据实际需要传递
                const res = await getIntentionInfo({ step: 2 /* 或其他参数 */ });

                if (res.status === 200 && res.data) {
                    const detailData = res.data;

                    // 将接口返回的数据合并到 formData
                    // 确保 detailData 中的字段能覆盖 formData 的初始空值
                    this.formData = { ...this.formData, ...detailData };

                    // --- 所在地区回显 ---
                    if (detailData.province_code && detailData.city_code && detailData.county_code) {
                        // 需要根据 code 查找名称
                        const provinceName = await this.findRegionNameByCode(detailData.province_code,);
                        const cityName = await this.findRegionNameByCode(detailData.city_code, detailData.province_code); // 可能需要父级 code 辅助查找
                        const countyName = await this.findRegionNameByCode(detailData.county_code, detailData.city_code); // 可能需要父级 code 辅助查找
                        console.log(provinceName, cityName, countyName);

                        if (provinceName && cityName && countyName) {
                            this.formData.regionText = `${provinceName} ${cityName} ${countyName}`;
                        } else {
                            console.warn("未能根据编码找到完整的所在地区名称:", detailData.province_code, detailData.city_code, detailData.county_code);
                            // 可以考虑显示编码作为后备，或者提示信息不完整
                            this.formData.regionText = '地区信息不完整';
                        }

                    }

                    // --- 结算开户行地区回显 ---
                    if (detailData.settle_province_code && detailData.settle_city_code) {
                        // 直接使用接口返回的名称
                        if (detailData.settle_province_name && detailData.settle_city_name) {
                            this.formData.settleRegionText = `${detailData.settle_province_name} ${detailData.settle_city_name}`;
                        } else {

                        }
                        // 编码已通过上面的 spread operator (...) 赋值到 formData
                        // this.formData.settle_province_code = detailData.settle_province_code;
                        // this.formData.settle_city_code = detailData.settle_city_code;

                        // 如果是对公账户且有城市代码，可能需要触发获取银行列表
                        if (this.formData.acct_type_code == 57 && this.formData.settle_city_code) {
                            // this.fetchBankList(); // 调用获取银行列表的方法
                        }
                    }



                } else {
                    uni.showToast({ title: res.message || '加载详情失败', icon: 'none' });
                }
            } catch (error) {
                console.error('加载商户申请详情失败:', error);
                uni.showToast({ title: '加载失败，请稍后重试', icon: 'none' });
            } finally {
                uni.hideLoading();
            }
        },

        // 根据地区编码查找名称的辅助函数
        // 根据地区编码查找名称的辅助函数
        async findRegionNameByCode(code, parentCode = null) {
            // 1. 等待接口响应
            const res = await lklOrganization({ parent_code: parentCode });
            const regionList = res.data || [];
            // 2. 查找匹配项
            const region = regionList.find(item => item.code == code);
            // 3. 显式返回 name 或 null
            return region ? region.name : null;
        },


        async getProvinceList() {
            const res = await lklOrganization({ parent_code: "" });
            this.provinceList = res.data || [];
            this.regionColumns = [this.provinceList.map(i => i.name), [], []];
            // this.cityList = [];
            // this.countyList = [];
        },
        // 替换为新的 showRegionPicker 和 columnChange 实现
        async showRegionPicker() {
            // console.log("showRegionPicker");
            if (this.isViewMode) return;
            // 打开选择器时，查三级，市和区用第一个省、市的code查
            if (!this.provinceList.length) {
                const res = await lklOrganization({ parent_code: '' });
                if (res.status === 200 && res.data) {
                    this.provinceList = res.data;
                }
            }
            // 查市
            let cityRes = await lklOrganization({ parent_code: this.provinceList[0].code });
            if (cityRes.status === 200 && cityRes.data) {
                this.cityList = cityRes.data;
            }
            // 查区
            console.log(this.cityList[0]?.code);

            let countyRes = await lklOrganization({ parent_code: this.cityList[0]?.code || '' });
            if (countyRes.status === 200 && countyRes.data) {
                this.countyList = countyRes.data;
            }
            // 设置columns
            this.regionColumns = [
                this.provinceList.map(i => i.name),
                this.cityList.map(i => i.name),
                this.countyList.map(i => i.name)
            ];
            this.showRegionPickerFlag = true;
            this.defaultIndex1 = [0, 0, 0];
        },
        async columnChange(e) {
            const { columnIndex, index } = e;
            if (columnIndex === 0) {
                // 省变化，查市和区
                const provinceCode = this.provinceList[index].code;
                const cityRes = await lklOrganization({ parent_code: provinceCode });
                if (cityRes.status === 200 && cityRes.data) {
                    this.cityList = cityRes.data;
                } else {
                    this.cityList = [];
                }
                // 查区，默认用第一个市
                let countyList = [];
                if (this.cityList.length) {
                    const countyRes = await lklOrganization({ parent_code: this.cityList[0].code });
                    if (countyRes.status === 200 && countyRes.data) {
                        countyList = countyRes.data;
                    }
                }
                this.countyList = countyList;
                this.regionColumns = [
                    this.provinceList.map(i => i.name),
                    this.cityList.map(i => i.name),
                    this.countyList.map(i => i.name)
                ];
                this.defaultIndex1 = [index, 0, 0];
            } else if (columnIndex === 1) {
                // 市变化，查区
                const cityCode = this.cityList[index].code;
                const countyRes = await lklOrganization({ parent_code: cityCode });
                if (countyRes.status === 200 && countyRes.data) {
                    this.countyList = countyRes.data;
                } else {
                    this.countyList = [];
                }
                this.regionColumns = [
                    this.provinceList.map(i => i.name),
                    this.cityList.map(i => i.name),
                    this.countyList.map(i => i.name)
                ];
            }
        },

        confirmRegion(e) {
            const [provinceIndex, cityIndex, countyIndex] = e.indexs;

            const province = this.provinceList[provinceIndex] || {};
            const city = this.cityList[cityIndex] || {};
            const county = this.countyList[countyIndex] || {};

            this.formData.province_code = province.code || '';
            this.formData.city_code = city.code || '';
            this.formData.county_code = county.code || '';
            this.formData.regionText = [province.name, city.name, county.name].filter(Boolean).join(' ');
            this.showRegionPickerFlag = false;
        },

        cancelRegion() {
            this.showRegionPickerFlag = false;
        },
        // 设置滚动区域高度
        setScrollHeight() {
            const that = this;
            uni.getSystemInfo({
                success(res) {
                    // 设置滚动区域高度为屏幕高度
                    that.scrollHeight = res.windowHeight;
                }
            });
        },
        // 显示银行选择器
        async showBankPicker() {
            // 检查是否已选择结算地区
            if (!this.formData.settle_city_code) {
                uni.showToast({
                    title: '请先选择结算开户行地区',
                    icon: 'none'
                });
                return;
            }

            try {
                uni.showLoading({
                    title: '加载银行列表中...'
                });

                // 根据城市code获取银行列表
                const res = await lklBankInfo({
                    area_code: this.formData.settle_city_code,
                    bank_name: this.bankSearchKeyword || '' // 可以传空字符串获取所有银行
                });

                uni.hideLoading();

                if (res.status === 200 && res.data) {
                    // 保存完整的银行信息列表
                    this.bankInfoList = res.data;
                    // 只提取银行名称用于显示
                    this.bankList = res.data.map(item => item.branchBankName);

                    if (this.bankList.length === 0) {
                        uni.showToast({
                            title: '该地区暂无可用银行',
                            icon: 'none'
                        });
                        return;
                    }

                    this.showBankPickerFlag = true;
                } else {
                    uni.showToast({
                        title: '获取银行列表失败',
                        icon: 'none'
                    });
                }
            } catch (error) {
                uni.hideLoading();
                console.error('获取银行列表失败', error);
                uni.showToast({
                    title: '获取银行列表失败',
                    icon: 'none'
                });
            }
        },


        // 确认银行选择
        confirmBank(e) {
            const index = e.indexs[0];
            const bankInfo = this.bankInfoList[index];

            // 更新表单数据，使用正确的字段名
            this.formData.branch_bank_name = bankInfo.branchBankName;
            this.formData.branch_bank_no = bankInfo.branchBankNo;
            this.formData.clear_no = bankInfo.clearNo || '';

            // 关闭选择器
            this.showBankPickerFlag = false;
        },

        // 取消银行选择
        cancelBank() {
            this.showBankPickerFlag = false;
        },

        // 搜索银行（可选功能）
        async searchBank() {
            if (!this.formData.settle_city_code) {
                uni.showToast({
                    title: '请先选择结算开户行地区',
                    icon: 'none'
                });
                return;
            }

            try {
                uni.showLoading({
                    title: '搜索中...'
                });

                const res = await lklBankInfo({
                    area_code: this.formData.settle_city_code,
                    bank_name: this.bankSearchKeyword
                });

                uni.hideLoading();

                if (res.status === 200 && res.data) {
                    this.bankInfoList = res.data;
                    this.bankList = res.data.map(item => item.branchBankName);

                    if (this.bankList.length === 0) {
                        uni.showToast({
                            title: '未找到相关银行',
                            icon: 'none'
                        });
                    } else {
                        this.showBankPickerFlag = true;
                    }
                }
            } catch (error) {
                uni.hideLoading();
                console.error('搜索银行失败', error);
            }
        },



        // 获取结算地区数据
        getSettleRegionData() {
            lklBankOrganization().then(res => {
                if (res.status === 200 && res.data) {
                    this.settleRegionData = res.data;
                    this.settleProvinceList = res.data;

                    // 初始化省份列
                    const provinces = this.settleProvinceList.map(item => item.name);
                    this.settleRegionColumns[0] = provinces;

                    // 初始化城市列
                    if (this.settleProvinceList.length > 0) {
                        this.settleCityList = this.settleProvinceList[0].children || [];
                        const cities = this.settleCityList.map(item => item.name);
                        this.settleRegionColumns[1] = cities;

                    }
                    this.defaultIndex = [0, 0]
                }
            }).catch(err => {
                console.error('获取结算地区数据失败', err);
                uni.showToast({
                    title: '获取结算地区数据失败',
                    icon: 'none'
                });
            });
        },

        // 结算地区选择器列变化事件
        // 结算地区选择器列变化事件
        async settleColumnChange(e) {
            const { columnIndex, index } = e;

            // 只处理第一列（省份）变化
            if (columnIndex === 0) {
                // 获取选中省份的code
                const provinceCode = this.settleProvinceList[index].code;

                // 根据选中省份获取城市列表
                const res = await lklOrganization({ parent_code: provinceCode });
                if (res.status === 200 && res.data) {
                    // 保存城市列表
                    this.settleCityList = res.data;

                    // 更新地区选择器的城市列
                    this.settleRegionColumns = [
                        this.settleRegionColumns[0],
                        this.settleCityList.map(item => item.name)
                    ];
                    // 重置默认选中索引
                    this.defaultIndex = [index, 0];
                }
            }
        },


        // 显示日期选择器
        showDatePicker(field) {
            if (this.isViewMode) return;
            console.log(field, '选择日期');

            this.currentDateField = field;
            this.showDatePickerFlag = true;
        },

        // 确认日期选择
        confirmDate(e) {
            const date = this.formatDate(e.value);

            switch (this.currentDateField) {
                case 'license_start':
                    this.formData.license_dt_start = date;
                    break;
                case 'license_end':
                    this.formData.license_dt_end = date;
                    break;
                case 'lar_id_start':
                    this.formData.lar_id_card_start = date;
                    break;
                case 'lar_id_end':
                    this.formData.lar_id_card_end = date;
                    break;
                case 'acct_id_start':
                    this.formData.acct_id_dt_start = date;
                    break;
                case 'acct_id_end':
                    this.formData.acct_id_dt_end = date;
                    break;
            }

            this.showDatePickerFlag = false;
        },

        // 取消日期选择
        cancelDate() {

            this.showDatePickerFlag = false;
        },

        // 格式化日期
        formatDate(timestamp) {
            const date = new Date(timestamp);
            const year = date.getFullYear();
            const month = (date.getMonth() + 1).toString().padStart(2, '0');
            const day = date.getDate().toString().padStart(2, '0');
            return `${year}-${month}-${day}`;
        },

        // 显示结算地区选择器
        async showSettleRegionPicker() {
            if (this.isViewMode) return;
            if (!this.settleProvinceList.length) {
                const res = await lklOrganization({ parent_code: '' });
                if (res.status === 200 && res.data) {
                    this.settleProvinceList = res.data;
                }
            }

            // 查询市级数据（默认使用第一个省的code）
            if (this.settleProvinceList.length > 0) {
                const cityRes = await lklOrganization({ parent_code: this.settleProvinceList[0].code });
                if (cityRes.status === 200 && cityRes.data) {
                    this.settleCityList = cityRes.data;
                }
            }

            // 更新选择器列数据
            this.settleRegionColumns = [
                this.settleProvinceList.map(item => item.name),
                this.settleCityList.map(item => item.name)
            ];
            this.defaultIndex = [0, 0]; // 默认选中第一个省的第一个市
            // 显示选择器
            this.showSettleRegionPickerFlag = true;
        },

        // 确认结算地区选择
        confirmSettleRegion(e) {
            const [provinceIndex, cityIndex] = e.indexs;

            // 获取选中的省市数据
            const province = this.settleProvinceList[provinceIndex];
            const city = this.settleCityList[cityIndex];

            // 更新表单数据
            this.formData.settle_province_code = province.code;
            this.formData.settle_province_name = province.name;
            this.formData.settle_city_code = city.code;
            this.formData.settle_city_name = city.name;

            // 更新显示文本
            this.formData.settleRegionText = `${province.name} ${city.name}`;

            // 关闭选择器
            this.showSettleRegionPickerFlag = false;

            // 清空银行相关信息，因为银行列表依赖于城市
            this.formData.branch_bank_name = '';
            this.formData.branch_bank_no = '';
            this.formData.clear_no = '';
        },

        // 取消结算地区选择
        cancelSettleRegion() {
            this.showSettleRegionPickerFlag = false;
        },

        // 上传图片
        uploadImage(field) {
            if (this.isViewMode) return; // 查看模式下不允许修改

            const that = this;
            that.$util.uploadImageOne('upload/image', function (res) {
                if (res.status === 200 && res.data) {
                    that.formData[field] = res.data.path;
                }
            });
        },

        // 预览图片
        previewImage(field) {
            const url = this.formData[field];
            if (url) {
                uni.previewImage({
                    urls: [url],
                    current: url
                });
            }
        },

        // 删除图片
        deleteImage(field) {
            if (this.isViewMode) return; // 查看模式下不允许修改

            this.formData[field] = "";
        },

        // 表单验证
        validateForm() {
            // 基础信息验证
            if (!this.formData.email) {
                uni.showToast({
                    title: '请输入商户邮箱',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.mer_reg_name) {
                uni.showToast({
                    title: '请输入商户注册名称',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.mer_name) {
                uni.showToast({
                    title: '请输入商户名称',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.mer_addr) {
                uni.showToast({
                    title: '请输入商户详细地址',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.province_code || !this.formData.city_code || !this.formData.county_code) {
                uni.showToast({
                    title: '请选择所在地区',
                    icon: 'none'
                });
                return false;
            }

            // 企业类型需要验证营业执照信息
            if (this.formData.merchant_type === 1) {
                if (!this.formData.mer_blis) {
                    uni.showToast({
                        title: '请输入营业执照号',
                        icon: 'none'
                    });
                    return false;
                }

                if (!this.formData.license_dt_start || !this.formData.license_dt_end) {
                    uni.showToast({
                        title: '请选择营业执照有效期',
                        icon: 'none'
                    });
                    return false;
                }
            }

            if (!this.formData.B9) {
                uni.showToast({
                    title: '请输入主营业务',
                    icon: 'none'
                });
                return false;
            }

            // 法人/联系人信息验证
            if (this.formData.is_legal_person === 1) {
                if (!this.formData.lar_name) {
                    uni.showToast({
                        title: '请输入法人姓名',
                        icon: 'none'
                    });
                    return false;
                }

                if (!this.formData.lar_id_card) {
                    uni.showToast({
                        title: '请输入法人证件号码',
                        icon: 'none'
                    });
                    return false;
                }

                if (!this.formData.lar_id_card_start || !this.formData.lar_id_card_end) {
                    uni.showToast({
                        title: '请选择法人证件有效期',
                        icon: 'none'
                    });
                    return false;
                }
            }

            if (!this.formData.B27) {
                uni.showToast({
                    title: '请输入联系人姓名',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.B30) {
                uni.showToast({
                    title: '请输入联系人手机号',
                    icon: 'none'
                });
                return false;
            }

            // 结算账户信息验证
            if (this.formData.acct_type_code === 57) {
                if (!this.formData.branch_bank_name) {
                    uni.showToast({
                        title: '请选择开户行名称',
                        icon: 'none'
                    });
                    return false;
                }
            }

            if (!this.formData.settle_province_code || !this.formData.settle_city_code) {
                uni.showToast({
                    title: '请选择结算地区',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.acct_no) {
                uni.showToast({
                    title: '请输入结算人银行卡号',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.acct_name) {
                uni.showToast({
                    title: '请输入结算人账户名称',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.acct_id_card) {
                uni.showToast({
                    title: '请输入结算人证件号码',
                    icon: 'none'
                });
                return false;
            }

            // 文件上传验证
            if (!this.formData.z_idcard_img) {
                uni.showToast({
                    title: '请上传身份证正面照片',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.f_idcard_img) {
                uni.showToast({
                    title: '请上传身份证反面照片',
                    icon: 'none'
                });
                return false;
            }

            if (this.formData.merchant_type === 1 && !this.formData.license_pic_img) {
                uni.showToast({
                    title: '请上传营业执照照片',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.acct_img) {
                uni.showToast({
                    title: '请上传银行卡照片',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.agree_ment_img) {
                uni.showToast({
                    title: '请上传入网协议',
                    icon: 'none'
                });
                return false;
            }

            if (this.formData.acct_type_code === 57 && !this.formData.openining_permit_img) {
                uni.showToast({
                    title: '请上传开户许可证',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.checkstand_img) {
                uni.showToast({
                    title: '请上传收银台照片',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.shop_outside_img) {
                uni.showToast({
                    title: '请上传门头照片',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.shop_inside_img) {
                uni.showToast({
                    title: '请上传店铺内部照片',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.z_settle_img) {
                uni.showToast({
                    title: '请上传结算人身份证人像面',
                    icon: 'none'
                });
                return false;
            }

            if (!this.formData.f_settle_img) {
                uni.showToast({
                    title: '请上传结算人身份证反面照',
                    icon: 'none'
                });
                return false;
            }

            if (this.formData.is_legal_person === 0 && !this.formData.legal_auth_img) {
                uni.showToast({
                    title: '请上传法人授权函',
                    icon: 'none'
                });
                return false;
            }

            return true;
        },
        /**
        * 根据地址获取经纬度
        */
        getGeoLocation() {
            // 如果地址为空，则不处理
            if (!this.formData.mer_addr) {
                return;
            }



            // 完整地址 = 省市区 + 详细地址
            const fullAddress = this.formData.mer_addr;

            // 显示加载提示
            uni.showLoading({
                title: '获取位置信息...'
            });

            // 使用uni-app的request方法调用腾讯地图API
            uni.request({
                url: 'https://apis.map.qq.com/ws/geocoder/v1/',
                method: 'GET',
                data: {
                    key: 'A2KBZ-XAKKT-T6LXN-V7T3Z-RCIIJ-2FBLJ', // 替换为您的腾讯地图API Key
                    address: fullAddress,
                    region: this.formData.province_name || '', // 可选，省份名称
                },
                success: (res) => {
                    uni.hideLoading();

                    if (res.data && res.data.status === 0 && res.data.result) {
                        // 获取经纬度成功
                        const location = res.data.result.location;
                        this.formData.longitude = location.lng.toString(); // 经度
                        this.formData.latitude = location.lat.toString(); // 纬度

                        console.log('获取经纬度成功:', this.formData.longitude, this.formData.latitude);
                    } else {
                        // 获取失败
                        uni.showToast({
                            title: '无法获取位置信息，请检查地址是否正确',
                            icon: 'none'
                        });
                    }
                },
                fail: (err) => {
                    uni.hideLoading();
                    console.error('获取经纬度失败:', err);
                    uni.showToast({
                        title: '获取位置信息失败，请稍后重试',
                        icon: 'none'
                    });
                }
            });
        },

        // 提交表单
        async submitForm() {
            if (this.isViewMode) return; // 查看模式下不允许提交

            // 表单验证
            // if (!this.validateForm()) {
            //     return;
            // }
            // 如果经纬度为空，尝试获取
            // if (!this.formData.longitude || !this.formData.latitude) {
            //     // await this.getGeoLocation();
            //     this.formatDate.longtude = 116.404;
            //     this.formatDate.latitude = 39.915;
            //     // console.log('获取经纬度成功:', this.formData.longitude, this.formData.latitude)
            // }
            // 提交表单数据
            uni.showLoading({
                title: '提交中...'
            });


            console.log(this.formData);

            create_second(this.formData).then(res => {
                uni.hideLoading();

                if (res.status === 200) {
                    uni.showToast({
                        title: '提交成功',
                        icon: 'success'
                    });

                    // 提交成功后返回上一页
                    setTimeout(() => {
                        uni.navigateBack();
                    }, 1500);
                } else {
                    uni.showToast({
                        title: res.message || '提交失败',
                        icon: 'none'
                    });
                }
            }).catch(err => {
                uni.hideLoading();
                uni.showToast({
                    title: err || '提交失败',
                    icon: 'none'
                });
                console.error('提交失败', err);
            });
        }
    }
}
</script>

<style lang="scss" scoped>
.shop-apply-container {
    background-color: #f5f5f5;
    min-height: 100vh;
}

.scroll-container {
    padding-bottom: 40rpx;
}

.info-section {
    background-color: #ffffff;
    border-radius: 12rpx;
    margin: 20rpx;
    padding: 30rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.section-header {
    display: flex;
    align-items: center;
    margin-bottom: 30rpx;
}

.section-icon {
    margin-right: 20rpx;
}

.section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333333;
}

.form-item {
    margin-bottom: 30rpx;
}

.item-label {
    display: block;
    font-size: 28rpx;
    color: #666666;
    margin-bottom: 10rpx;
}

.required::before {
    content: '*';
    color: #ff0000;
    margin-right: 6rpx;
}

.date-picker-group {
    display: flex;
    align-items: center;
}

.date-picker {
    width: 200rpx;
    height: 60rpx;
    border: 1rpx solid #e5e5e5;
    border-radius: 10rpx;
    padding: 0 20rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 28rpx;
    color: #333333;
    margin-right: 20rpx;
}

.date-separator {
    margin: 0 20rpx;
    color: #999999;
}

.upload-container {
    margin-top: 10rpx;
}

.upload {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
}

.pictrue {
    width: 200rpx;
    height: 200rpx;
    margin-right: 20rpx;
    margin-bottom: 20rpx;
    position: relative;
    border-radius: 10rpx;
    overflow: hidden;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.pictrue image {
    width: 100%;
    height: 100%;
}

.pictrue .iconfont {
    // position: absolute;
    padding: 3rpx;
    font-size: 40rpx;
    color: #ffffff;
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 50%;
    width: 42rpx;
    height: 42rpx;
    text-align: center;
    line-height: 40rpx;
}

.icon-guanbi1 {
    position: absolute;
    right: 10rpx;
    top: 10rpx;
}

.acea-row {
    display: flex;
    border: 1px dashed #dcdcdc;
    justify-content: center;
    align-items: center;
    color: #999999;
    font-size: 26rpx;
}

.row-center-wrapper {
    align-items: center;
    justify-content: center;
}

.row-column {
    flex-direction: column;
}

.icon-icon25201 {
    font-size: 50rpx;
    margin-bottom: 10rpx;
}

.upload-tip {
    font-size: 24rpx;
    color: #999999;
    margin-top: 10rpx;
}

.submit-section {
    padding: 40rpx;
}

/* 查看模式下的样式 */
.u-input--disabled {
    color: #666 !important;
}
</style>