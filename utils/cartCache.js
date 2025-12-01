// +----------------------------------------------------------------------
// | liuniu [ liuniu赋能开发者，助力企业发展 ]
// +----------------------------------------------------------------------
// | Copyright (c) 2015~2024 https://www.liuniukeji.com All rights reserved.
// +----------------------------------------------------------------------
// | Licensed liuniu并不是自由软件，未经许可不能去掉liuniu相关版权
// +----------------------------------------------------------------------
// | Author: liuniu Team <admin@liuniu.com>
// +----------------------------------------------------------------------
import { CART_TIME,CART_ID} from '@/config/cache';
import Cache from '../utils/cache';
export function checkCart() {
	let cartTime = 0
	if(Cache.get(CART_TIME)){
		let time = Cache.get(CART_TIME)
		cartTime = time + (2 * 60 * 60 * 1000); // 计算两个小时之后的时间戳
	}
	let newTime = Date.now();
	if (cartTime < newTime) {
		Cache.clear(CART_ID);
		Cache.clear(CART_TIME);
		return false;
	} else {
		return true;
	}
}