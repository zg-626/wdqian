// +----------------------------------------------------------------------
// | liuniu [ liuniu赋能开发者，助力企业发展 ]
// +----------------------------------------------------------------------
// | Copyright (c) 2015~2024 https://www.liuniukeji.com All rights reserved.
// +----------------------------------------------------------------------
// | Licensed liuniu并不是自由软件，未经许可不能去掉liuniu相关版权
// +----------------------------------------------------------------------
// | Author: liuniu Team <admin@liuniu.com>
// +----------------------------------------------------------------------
import { history } from '@/api/public.js'
export default {
  data() {
    return {
      
    };
  },
  methods: {
    getHistory() {
			console.log(this.$util.getNowUrl(),'page')
      history({
				page:this.$util.getNowUrl()
			}).then(res=>{})
    },
  }
};