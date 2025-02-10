export enum storageEnum {
    /** token */
    TOKEN = 'IOCC_UI_TOKEN',
    /** 是否处于白名单 */
    INWHITELIST = 'IOCC_UI_INWHITELIST',
    /** refreshToken */
    REFRESHTOKEN = 'IOCC_UI_REFRESHTOKEN',
    /** 用户信息 */
    USERINFO = 'IOCC_UI_USERINFO',
    /** 当前登录人所拥有的权限 */
    PERMISSIONLINELIST = 'IOCC_UI_PERMISSIONLINELIST',
    /** 路线中的列出 展示类型 */
    LINETRAINNUMSHOW = 'IOCC_UI_LINETRAINNUMSHOW',
    /** 当前选中的路线 */
    CURRENTLINECODE = 'IOCC_UI_CURRENTLINECODE',
    /** 缓存路线设置信息【数据源自用户自己个性化设置，不会涉及HTTP请求】*/
    CACHELINESETTING = 'IOCC_UI_CUSTOM_CACHELINESETTING',
    /** 缓存路线设置信息【数据源自用户通过接口存储获取， 涉及HTTP请求】*/
    HTTPCACHELINESETTING = 'IOCC_UI_HTTP_CACHELINESETTING',
    /** 页面尺寸 */
    CHARTSIZE = 'IOCC_UI_CHARTSIZE',
    /** svg尺寸 */
    SVGSIZE = 'IOCC_UI_SVGSIZE',

    /** 应急事件信息 */
    EmergencyEvent = 'IOCC_UI_EMERGENCYEVENT',
    /** 应急处置建议 */
    EmergencySuggestion = 'IOCC_UI_EMERGENCYSUGGESTION',
    /** 发布调令 */
    InfoPublishTransfer = 'IOCC_UI_INFOPUBLISHTRANSFER',
    /** 公告与通知 */
    InfoPublicNotice = 'IOCC_UI_INFOPUBLICNOTICE',
    /** 警告与发布信息 */
    InfoWarningPublish = 'IOCC_UI_INFOWARNINGPUBLISH'
}
  
export enum storageEnumDefaultValue {
    /**
     * 【注】默认值，只能用于赋值给localStorage用的
     * 用途：列车超时时间(单位：秒)
     * */
    DEFAULTTRAINTIMEOUT = 30,
}