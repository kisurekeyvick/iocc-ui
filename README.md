# 项目结构说明
+ monitoring
```txt

```

# 快速登录功能 + 白名单
```txt
快速登录支持url参数：token、lineCode、inWhiteList
lineCode代表选中的路线
inWhiteList 代表白名单，不写改参数则认为项目不处于白名单中

快速登录2种写法：
(1) http://172.19.200.24:4188/iocc-ui/quickLogin?inWhiteList=true&width=7440&height=360
(2) http://172.19.200.24:4188/iocc-ui/quickLogin?token=****&width=7440&height=360
第一种处于白名单，则不加载basicData/line/list、system/user/getInfo。默认使用admin的用户信息，以及写死的路线权1、5、9、10
第二种token登录，会加载basicData/line/list、system/user/getInfo。
注意！！第二种token登录，如果用户线权没有1 5 9 10中的其中一个，大屏的路线切换可能不全，例如：用户A的线权之后1、9，那么只有1 9号线才能切换。

账号密码登录的2中写法
(1) http://172.19.200.24:4188/iocc-ui/?inWhiteList=true
(1) http://172.19.200.24:4188/iocc-ui/
第一种处于白名单，登录后不加载basicData/line/list、system/user/getInfo。默认使用admin的用户信息，以及写死的路线权1、5、9、10
第二种，会加载basicData/line/list、system/user/getInfo。
注意！！第二种登录，如果用户线权没有1 5 9 10中的其中一个，大屏的路线切换可能不全，例如：用户A的线权之后1、9，那么只有1 9号线才能切换。
```

# iframe嵌套
```html
本项路线最终是通过iframe嵌套在其他项目中，iframe写法如下：
<iframe 
    width="7440px" 
    height="360px"
    frameborder="0"
    src="http://172.19.200.24:4188/iocc-ui/quickLogin?inWhiteList=true&width=7440&height=360">
</iframe>

(1) iframe的宽高代表的是渲染的尺寸
(2) src url中查询参数：inWhiteList = true代表处于白名单中; width、height 代表的是svg渲染的尺寸
(3) 建议iframe的宽高和src中的宽高配置值一样  
```
