/*
 * @Author: 菠萝吹雪吹大雪 485209303@qq.com
 * @Date: 2025-05-13 13:58:53
 * @LastEditors: 菠萝吹雪吹大雪 485209303@qq.com
 * @LastEditTime: 2025-05-15 11:10:15
 * @FilePath: \我店4.0\我店4.0\api\meituan.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from "@/utils/request.js";
/**
 * 美团支付
 * @returns {*}
 */
export function meituanPay(data) {
	return request.post(`meituan/meituan_pay`, data);
}
/**
 * 订单详情
 * @param string uni 
*/
export function getOrderDetail(uni){
	return request.get('order/mtdetail/'+uni);
  }