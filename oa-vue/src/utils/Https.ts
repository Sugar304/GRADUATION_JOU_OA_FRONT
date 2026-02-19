import axios from "axios";
import type { AxiosResponse, InternalAxiosRequestConfig } from "axios";
import storage from "./Storage";
import router from "@/router";
import { ElMessage, ElMessageBox } from 'element-plus'
import Constants from "@/model/constants/Constants";
import {logout} from "@/api/UserApi";
import {useRouter} from "vue-router";

export const BASEURL: string = '/hoperun'

let config = {
    baseURL: BASEURL,
    timeout: 30000  // 设置最大请求时间
}

const https = axios.create(config);

// 请求拦截
https.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        // 处理请求头等逻辑
        config.headers = config.headers || {}
        config.headers['xll-session-key'] = storage.get(Constants.STORAGE_TOKEN)
        return config;
    },
    (error: any) => {
        Promise.reject(error);
    }
);

// 响应拦截
https.interceptors.response.use(
    async (res: AxiosResponse) => {
        const user = storage.get(Constants.STORAGE_USER)
        if (user && user.username) {
            const ur = res.headers['air-ur'];
            const token = res.headers['xll-session-key'];
            if (ur && token && (ur == user.username)) {
               storage.set(Constants.STORAGE_TOKEN, token)
            }
        }
        const data: any = res.data

        if (data.code && data.code === 401) {
            ElMessage({
                type: 'error',
                message: `登陆状态过期, 请重新登录`
            })
            const event_logout = new CustomEvent(Constants.EVENT_LOGOUT);
            window.dispatchEvent(event_logout);
        } else if (data.code && data.code !== 200) {
            ElMessage({
                type: 'error',
                message: `出错了!!! => ${res.data.msg}`
            })
        }
        return res
    },
    (error: any) => {
        ElMessage({
            type: 'error',
            message: `出错了!!! => ${error.message || `未知错误`}`
        })
        return error;
    }
);

export default https;
