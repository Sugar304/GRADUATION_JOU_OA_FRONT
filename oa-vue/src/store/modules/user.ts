// // @ts-ignore
// import { createStore } from 'vuex';
// import {ref} from "vue";
// import Storage from "@/utils/Storage";
// import Constants from "@/model/constants/Constants";
//
// const user = ref(Storage.get(Constants.STORAGE_USER));
//
// const userStore = createStore({
//     state: {
//         username: user.value ? user.value.realName : ''
//     },
//     mutations: {
//         setUserName(state:any, newName :string) {
//             state.username = newName;
//         }
//     }
// });
//
//
// export default userStore;
import Storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
// @ts-ignore
import type { Module } from 'vuex';

// 获取初始用户
const user = Storage.get(Constants.STORAGE_USER);

// 定义用户状态接口
export interface UserState {
    username: string;
}

// 创建用户模块
const userModule: Module<UserState, any> = {
    namespaced: true, // 重要: 开启命名空间
    state: () => ({
        username: user ? user.realName : ''
    }),
    mutations: {
        setUserName(state :any, newName: string) {
            state.username = newName;
        }
    },

};

// 重点: 导出模块而非 store
export default userModule;
