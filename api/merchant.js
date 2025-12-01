/*
 * @Author: 菠萝吹雪吹大雪 485209303@qq.com
 * @Date: 2025-04-14 13:49:39
 * @LastEditors: 菠萝吹雪吹大雪 485209303@qq.com
 * @LastEditTime: 2025-05-23 10:29:12
 * @FilePath: \我店多商户\uni-app\api\merchant.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from "@/utils/request.js";
/**
 * 商户首页数据
 * @param object data
*/
export function getStatistics(id){
  return request.get(`admin_offline/${id}/statistics`);
}
/**
 * 订单
 * @param object data
*/
export function getOrderListApi(id,data){
    return request.get(`admin_offline/${id}/order_list`,data);
  }
  /**
   * 商务人员信息
   * @param object data
   * */
  export function getBusiness(){
    return request.get(`user_info`);
  }
  /**
   * 关联店铺列表
   * @param object data
   * */
  export function getStoreList( data){
    return request.get(`store/merchant/agentLst`,data);
  }
    /**
   * 个人龙虎榜
   * @param object data
   * */
    export function getRanking( data){
      return request.get(`user/invite_ranking`,data);
    }
     /**
   * 下级列表
   * @param object data
   * */
     export function getSubordinateList( data){
      return request.get(`user/subordinate_list`,data);
    }
      /**
      * 获取区域店铺信息
      * @param object data
      * */
      export function getAreaList( id){
        return request.get(`admin_offline/78/order_info`,
        {
          id :id
        }
        );
      }

/**
 * 商家余额提现列表
 * @param object data
*/
export function withdrawLst(data){
  return request.get(`store/merchant/withdraw_lst`,data);
}
/**
 * 商家各类数据列表
 * @param object data
*/
export function merchantData(data){
  return request.get(`store/merchant/merchant_data`,data);
}
/**
 * 商家转移抵用券
 * @param object data
*/
export function couponExchange(data){
  return request.get(`store/merchant/coupon_exchange`,data);
}