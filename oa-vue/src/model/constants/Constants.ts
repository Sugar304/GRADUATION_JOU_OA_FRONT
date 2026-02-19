// src/constants/Constants.ts

import CryptoJS from "crypto-js";

export default class Constants {
    // 系统开始日期
    public static readonly __start = new Date(2024, 6, 1, 0, 0, 0, 0);

    // 用户状态常量
    public static readonly USER_STATUS_ACTIVE: number = 1;
    public static readonly USER_STATUS_INACTIVE: number = 0;

    // 性别常量
    public static readonly GENDER_MALE: number = 1;
    public static readonly GENDER_FEMALE: number = 2;

    // 时间格式
    public static readonly DATE_FORMAT: string = 'YYYY-MM-DD';
    public static readonly DATE_TIME_FORMAT: string = 'YYYY-MM-DD HH:mm:ss';

    // 配置
    public static readonly APP_NAME: string = 'OA System';
    public static readonly PASSWORD_KEY = CryptoJS.enc.Utf8.parse('HopeRunHarmonyOS');

    //系统配置
    public static readonly APP_VERSION: string = 'VERSION';
    public static readonly CONFIG_ATTENDANCE_USER_EXCLUDE: string = 'ATTENDANCE_USER_EXCLUDE';
    public static readonly CONFIG_HUMAN_RESOURCE_URL: string = 'HUMAN_RESOURCE_URL';

    // 事件
    public static readonly EVENT_LOGOUT: string = 'EVENT_LOGOUT';
    public static readonly EVENT_ATTENDANCE: string = 'EVENT_ROUTE_ATTENDANCE';
    public static readonly EVENT_DOWNLOAD: string = "EVENT_DOWNLOAD"
    // ToDoDrawer事件
    public static readonly DRAWER_IGNORED: string = 'drawer_ignored';
    public static readonly DRAWER_IGNORE_STATUS: string = 'drawer_ignore_status';
    public static readonly DRAWER_RESET_IGNORE_STATUS: string = 'drawer_reset_ignore_status';


    // 存储常量
    public static readonly STORAGE_TOKEN: string = 'TOKEN';
    public static readonly STORAGE_USER: string = 'STORAGE_USER';
    public static readonly STORAGE_ALLOW_ROUTER: string = 'STORAGE_ALLOW_ROUTER';
    public static readonly STORAGE_ALLOW_ROUTER2: string = 'STORAGE_ALLOW_ROUTER2';
    public static readonly STORAGE_ATTENDANCE_PROJECT: string = 'STORAGE_ATTENDANCE_PROJECT';
    public static readonly STORAGE_ATTENDANCE_ABSENCE: string = 'STORAGE_ATTENDANCE_ABSENCE';
    public static readonly STORAGE_ATTENDANCE_CARBON: string = 'STORAGE_ATTENDANCE_CARBON';
    public static readonly STORAGE_ATTENDANCE_LIST: string = 'STORAGE_ATTENDANCE_LIST';
    public static readonly STORAGE_ATTENDANCE_REMINDER: string = 'STORAGE_ATTENDANCE_REMINDER';
    public static readonly STORAGE_PROJECT_REMINDER: string = 'STORAGE_PROJECT_REMINDER';
    public static readonly STORAGE_EXTMPROJECT_REMINDER: string = 'STORAGE_EXTMPROJECT_REMINDER';
    public static readonly STORAGE_ASSET_REMINDER: string = 'STORAGE_ASSET_REMINDER';
    public static readonly STORAGE_PRODUCT_REMINDER_TAB: string = 'STORAGE_PRODUCT_REMINDER_TAB';
    public static readonly STORAGE_ATTENDANCE_REMINDER_TAB: string = 'STORAGE_ATTENDANCE_REMINDER_TAB';
    public static readonly STORAGE_PRODUCT_REMINDER_MODEL: string = 'STORAGE_PRODUCT_REMINDER_MODEL';
    public static readonly STORAGE_SYSTEM_VERSION: string = 'STORAGE_SYSTEM_VERSION';
}
