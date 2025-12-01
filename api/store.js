// +----------------------------------------------------------------------
// | liuniu [ liuniu赋能开发者，助力企业发展 ]
// +----------------------------------------------------------------------
// | Copyright (c) 2015~2024 https://www.liuniukeji.com All rights reserved.
// +----------------------------------------------------------------------
// | Licensed liuniu并不是自由软件，未经许可不能去掉liuniu相关版权
// +----------------------------------------------------------------------
// | Author: liuniu Team <admin@liuniu.com>
// +----------------------------------------------------------------------
import request from "@/utils/request.js";
/**
 * 获取产品详情
 * @param int id
 * 
 */
export function getProductDetail(id) {
	return request.get('store/product/detail/' + id, {}, {
		noAuth: true
	});
}
/**
 * 获取产品详情参数
 * @param int id
 * 
 */
export function getProductParmas(id) {
	return request.get('store/product/show/' + id, {}, {
		noAuth: true
	});
}
/**
 * 获取店铺推荐商品
 * @param int id
 * 
 */
export function getStoreRecommend(id) {
	return request.get('store/product/good_list/' + id, {}, {
		noAuth: true
	});
}
/**
 * 获取预览商品详情
 * @param int id
 * 
 */
export function getPreviewProDetail(data) {
	return request.get('store/product/preview', data, {
		noAuth: true
	});
}
/**
 * 产品分享二维码 推广员
 * @param int id
 */
export function getProductCode(id, data) {
	return request.get('store/product/qrcode/' + id, data);
}
/**
 * 添加收藏
 * @param int id
 * @param string category product=普通产品,product_seckill=秒杀产品
 */
export function collectAdd(data) {
	return request.post('user/relation/create', data);
}
/**
 * 删除收藏产品
 * @param int id
 * @param string category product=普通产品,product_seckill=秒杀产品
 */
export function collectDel(data) {
	return request.post('user/relation/delete', data);
}
/**
 * 购车添加
 * 
 */
export function postCartAdd(data) {
	return request.post('user/cart/create', data);
}
/**
 * 获取分类列表
 * 
 */
export function getCategoryList() {
	return request.get('store/product/category/lst', {}, {
		noAuth: true
	});
}
/**
 * 获取产品列表
 * @param object data
 */
export function getProductslist(data) {
	if (data.brand_id && Array.isArray(data.brand_id)) {
		data = {
			...data
		}
		data.brand_id = data.brand_id.toString()
	}
	return request.get('product/spu/lst', data, {
		noAuth: true
	});
}
/**
 * 获取优惠券商品列表
 * @param object data
 */
export function getCouponProductlist(data) {
	if (data.brand_id && Array.isArray(data.brand_id)) {
		data = {
			...data
		}
		data.brand_id = data.brand_id.toString()
	}
	return request.get('product/spu/coupon_product', data, {
		noAuth: true
	});
}
/**
 * 获取品牌列表
 * @param object data
 */
export function getBrandlist(data) {
	return request.get('store/product/brand/lst', data, {
		noAuth: true
	});
}
/**
 * 获取推荐产品
 * 
 */
export function getProductHot(page, limit) {
	return request.get("product/spu/recommend", {
		page: page === undefined ? 1 : page,
		limit: limit === undefined ? 10 : limit
	}, {
		noAuth: true
	});
}
/**
 * 获取商户推荐产品
 * 
 */
export function getMerProductHot(id,data) {
	return request.get(`product/spu/recommend`, {
		page: data.page === undefined ? 1 : data.page,
		limit: data.limit === undefined ? 10 : data.limit,
		mer_id: id || ''
	}, {
		noAuth: true
	});
}
/**
 * 批量收藏
 * 
 * @param object id
 * @param string category 
 */
export function collectAll(data) {
	return request.post('user/relation/batch/create', data);
}
/**
 * 首页产品的轮播图和产品信息
 * @param int type 
 * 
 */
export function getGroomList(type, data) {
	return request.get('product/spu/hot/' + type, data, {
		noAuth: true
	});
}
/**
 * 获取商品收藏列表
 * @param object data
 */
export function getCollectUserList(data) {
	return request.get('user/relation/product/lst', data)
}
/**
 * 获取商品收藏列表 -- 删除
 * @param object data
 */
export function userCollectDel(data) {
	return request.post('user/relation/batch/delete', data)
}
/**
 * 获取产品评论
 * @param int id
 * @param object data
 * 
 */
export function getReplyList(id, data) {
	return request.get('store/product/reply/lst/' + id, data, {
		noAuth: true
	})
}
/**
 * 产品评价数量和好评度
 * @param int id
 */
export function getReplyConfig(id) {
	return request.get('reply/config/' + id);
}
/**
 * 获取搜索关键字获取
 * 
 */
export function getSearchKeyword() {
	return request.get('common/hot_keyword', {}, {
		noAuth: true
	});
}
/**
 * 今日热搜列表
 * 
 */
export function getTodayHotSearch() {
	return request.get('product/spu/hot_lst', {}, {
		noAuth: true
	});
}
/**
 * 热销排行分类
 * 
 */
export function getHotRanking() {
	return request.get('product/spu/hot_top', {}, {
		noAuth: true
	});
}
/**
 * 商户列表
 * @returns {*}
 */
export function storeMerchantList(data) {
	return request.get("store/merchant/lst", data, {
		noAuth: true
	});
}
/**
 * 获取商铺详情
 * @param {Object} id 商铺id
 * @param {Object} data 商铺数据
 */
export function getStoreDetail(id, data) {
	return request.get("store/merchant/detail/" + id, data, {
		noAuth: true
	});
}
/**
 * 获取商铺商品列表
 * @param {Object} id 商铺 id
 * @param {Object} data 商铺商品列表数据
 */
export function getStoreGoods(id, data) {
	return request.get("product/spu/merchant/" + id, data, {
		noAuth: true
	});
}
/**
 * 获取商铺分类列表
 * @param {Object} id 商铺 id
 * @param {Object} data
 */
export function getStoreCategory(id, data) {
	return request.get("store/merchant/category/lst/" + id, data, {
		noAuth: true
	});
}
/**
 * 关注商铺
 * @param {Object} type_id 商铺 id
 */
export function followStore(type_id) {
	return request.post("user/relation/create", {
		type: 10,
		type_id: type_id
	});
}
/**
 * 取消商铺关注
 * @param {Object} type_id 商铺 id
 */
export function unfollowStore(type_id) {
	return request.post("user/relation/delete", {
		type: 10,
		type_id: type_id
	});
}
/**
 * 获取商铺优惠券
 * @param {Object} id
 */
export function getStoreCoupon(id) {
	return request.get("coupon/store/" + id, {
		noAuth: true
	});
}
/**
 * 获取商铺优惠券
 */
export function getMerchantLst(data) {
	return request.get("user/relation/merchant/lst", data, {
		noAuth: true
	});
}
/**
 * 物流信息
 */
export function express(id) {
	return request.post("ordero/express/" + id, {
		noAuth: true
	});
}
/**
 * 子集分类
 * @returns {*}
 */
export function storeCategory(pid) {
	return request.get("store/product/category", pid, {
		noAuth: true
	});
}
/**
 * 分销说明
 * @returns {*}
 */
export function bagExplain() {
	return request.get("store/product/bag/explain");
}
/**
 * 分销礼包推荐列表
 * @returns {*}
 */
export function bagRecommend() {
	return request.get("product/spu/bag/recommend");
}
/**
 * 分销礼包列表
 * @returns {*}
 */
export function productBag(data) {

	return request.get("product/spu/bag", data, {
		noAuth: true
	});
}
/**
 * 商铺二维码
 * @returns {*}
 */
export function merchantQrcode(id, data) {
	return request.get("store/merchant/qrcode/" + id, data, {
		noAuth: true
	});
}
/**
 * 推荐商品
 * @returns {*}
 */
export function merchantProduct(id, data) {
	if (data.brand_id && Array.isArray(data.brand_id)) {
		data = {
			...data
		}
		data.brand_id = data.brand_id.toString()
	}
	return request.get("product/spu/merchant/" + id, data, {
		noAuth: true
	});
}
/**
 * 推荐商品banner
 * @returns {*}
 */
export function getHotBanner(type) {
	return request.get("common/hot_banner/" + type, {}, {
		noAuth: true
	});
}
/**
 * 商户入驻表单
 * @returns {*}
 */
export function createGroup(data) {
	return request.post("user/group/create", data);
}
/**
 * 代理申请表单
 * @returns {*}
 */
export function create(data) {
	return request.post("intention/create", data);
}
/**
 * 商户入驻短信验证码
 * @returns {*}
 */
export function verify(data) {
	return request.post("auth/verify", data);
}
/**
 * 获取秒杀商品详情
 * @param int id
 * 
 */
export function getSeckillProductDetail(id) {
	return request.get('store/product/seckill/detail/' + id, {}, {
		noAuth: true
	});
}
/**
 * 获取秒杀商品详情参数
 * @param int id
 * 
 */
// export function getSeckillProductParmas(id) {
// 	return request.get('store/product/seckill/show/' + id, {}, {
// 		noAuth: true
// 	});
// }
/**
 * 直播推荐列表
 * @returns {*}
 */
export function getLiveList(data) {
	return request.get(`broadcast/hot`, data, {
		noAuth: true
	});
}
/**
 * 直播列表
 * @returns {*}
 */
export function getBroadcastListApi(data) {
	return request.get("broadcast/lst", data, {
		noAuth: true
	});
}
/**
 * 商户分类
 * @returns {*}
 */
export function merClassifly() {
	return request.get("intention/cate", {}, {
		noAuth: true
	});
}
/**
 * 获取预售商品详情
 * @param int id
 * 
 */
export function getPresellProductDetail(id) {
	return request.get('store/product/presell/detail/' + id, {}, {
		noAuth: true
	});
}
/**
 * 获取商户申请记录
 * @param int id
 * 
 */
export function getApplicationRecordList(data) {
	return request.get('intention/lst', data);
}
/**
 * 获取代理申请记录
 * @param int id
 * 
 */
export function getGroupList(data) {
	return request.get('user/group/lst', data);
}
/**
 * 获取商户申请详情
 * @param int id
 * 
 */
export function getGoodsDetails(id) {
	return request.get('intention/detail/' + id, {});
}
/**
 * 获取商务申请详情
 * @param int id
 * 
 */
export function getGroupDetails(id) {
	return request.get('user/group/detail/' + id, {});
}
/**
 * 修改入驻信息
 * @param int id
 * 
 */
export function updateGoodsRecord(id, data) {
	return request.post('intention/update/' + id, data);
}
/**
 * 修改申请信息
 * @param int id
 * 
 */
export function updateGroupRecord(id, data) {
	return request.post('user/group/update/' + id, data);
}
/**
 * 获取定位详细地址
 * @param int id
 * 
 */
export function getGeocoder(data) {
	return request.get(`lbs/geocoder?location=${data.lat},${data.long}`, {}, {
		noAuth: true
	});
}
/**
 * 获取店铺类型
 * @param int id
 * 
 */
export function getStoreTypeApi(data) {
	return request.get('intention/type', data, {
		noAuth: true
	});
}
/**
 * 获取参数列表
 * @param int id
 * 
 */
export function getParmasList(data) {
	return request.get('product/spu/params', data, {
		noAuth: true
	});
}
/**
 * 获取参数值列表
 * @param int id
 * 
 */
export function getParmasValue(id) {
	return request.get(`product/spu/params_value/${id}`, {}, {
		noAuth: true
	});
}
/**
 * 到货通知
 * 
 */
export function arrivalNoticeApi(data) {
	return request.post('store/product/increase_take',data);
}
/*
  获取图片验证码
*/ 
export function getCaptcha() {
	return request.get('captcha');
}
/*
	获取店铺资质
*/
export function storeCertificate(data) {
	return request.post(`store/certificate/${data.merId}`, data)
}
/**
 * 本地服务列表
 * @returns {*}
 */
export function storeServiceList(id, data) {
	return request.get(`product/spu/local/${id}`, data, {
		noAuth: true
	});
}
/**
 * 复制口令
 * @returns {*}
 */
export function copyPasswordApi(data) {
	return request.get(`product/spu/copy`, data, {
		noAuth: true
	});
}
/**
 * 口令搜索
 * @returns {*}
 */
export function copyPasswordSearch(data) {
	return request.get(`command/copy`, data, {
		noAuth: true
	});
}
/**
 * 套餐列表
 * @returns {*}
 */
export function getDiscountsLst(data) {
	return request.get(`discounts/lst`, data, {
		noAuth: true
	});
}
/**
 * 套餐--立即购买
 * @returns {*}
 */
export function discountsCartAdd(data) {
	return request.post('user/cart/batchCreate', data);
}
/**
 * 商品--价格说明
 * @returns {*}
 */
export function priceRuleApi(id) {
	return request.get(`store/product/price_rule/${id}`, {}, {
		noAuth: true
	});
}
/**
 * 获取支付二维码
 * @returns {*}
 */
export function getQrcode(id) {
	return request.get(`store/merchant/pay_code/${id}`, {}, {
		noAuth: true
	});
}
/**
 * 获取支付二维码列表
 * @returns {*}
 */
export function getQrcodeList(id) {
	return request.get(`store/merchant/pay_code_lst/${id}`, {}, {
		noAuth: true
	});
}
/**
 * 创建支付二维码
 * @returns {*}
 */
export function addQrcode(data) {
	return request.post(`store/merchant/create_pay_code`, data);
}
/**
 * 删除支付二维码
 * @returns {*}
 */
export function deleteQrcod(id) {
	return request.post(`store/merchant/delete_pay_code`,id);
}
/**
 * 修改支付二维码
 * @returns {*}
 * */
export function updateQrcod( data) {
	return request.post(`store/merchant/update_pay_code`, data);
}
/**
 * 开启关闭支付二维码
 * @returns {*}
 */
export function openQrcod(data) {
	return request.post(`store/merchant/close_pay_code`, data);
}
/**
 * 拉卡拉填信息
 * @returns {*}
 */
export function createFist(data) {
	return request.post('intention/create_first', data);
}
/**
 * 拉卡拉获取认证状态
 * @returns {*}
 * */
export function getStatus() {
	return request.post('intention/status');
}
/**
 * 拉卡拉获取入驻详情
 * @returns {*}
 * */
export function getIntentionInfo(data) {
	return request.post(`intention/info`,data, 
	);
}
/**
 * 获取地区查询
 * @returns {*}
 * */
export function lklOrganization(data) {
	return request.post(`intention/lklOrganization`,data, 
	);
}
/**
 * 获取银行地区查询
 * @returns {*}
 * */
export function lklBankOrganization(data) {
	return request.post(`intention/lklBankOrganization`,data, 
	);
}
/**
 * 银行列表查询
 * @returns {*}
 * */
export function lklBankInfo(data) {
	return request.post(`intention/lklBankInfo`,data, 
	);
}
/**
 * 商户进件
 * @returns {*}
 * */
export function create_second(data) {
	return request.post(`intention/create_second`,data, 
	);
}
/**
 * 分账业务开通
 * @returns {*}
 * */
export function createThree(data) {
	return request.post(`intention/create_three`,data, 
	);
}
/**
 * 分账关系绑定
 * @returns {*}
 * */
export function createFour(data) {
	return request.post(`intention/create_four`,data, 
	);
}
/**
 * 获取商户大类分类
 * @returns {*}
 * */
export function getMerClass(data) {
	return request.post(`intention/lklChildCate`,data, 
	);
}
/**
 * 商户提现
 * @returns {*}
 * */
export function getWithdraw(data) {
	return request.post(`store/merchant/withdraw`,data, 
	);
}