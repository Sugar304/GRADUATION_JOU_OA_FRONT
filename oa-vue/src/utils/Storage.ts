import CommonUtil from "./CommonUtil";
import Constants from "@/model/constants/Constants";

// storage.js
const storage = {
    set(key: string, value: any) {
        localStorage.setItem(key, JSON.stringify(value));
    },
    get(key: string) {
        const value = localStorage.getItem(key)
        if (value != null) {
            return CommonUtil.isJSON(value) ? JSON.parse(value) : value;
        } else {
            return null
        }
    },
    remove(key: string) {
        localStorage.removeItem(key);
    },
    clear() {
        const keyToKeep = Constants.STORAGE_SYSTEM_VERSION;
        let dataToKeep;
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i) as string;
            const value = localStorage.getItem(key) as string;
            if (key === keyToKeep) {
                dataToKeep = value;
            }
            if (key !== keyToKeep) {
                localStorage.removeItem(key);
                console.log("remove__"+key)
            }
        }
        if (dataToKeep !== undefined) {
            localStorage.setItem(keyToKeep,dataToKeep);
        }
    },
    setWithExpiry(key: string, value: any, time: number) {
        const now = new Date();
        const item = {
            value: value,
            expired: now.getTime() + time, // ttl 是过期时间（以毫秒为单位）
        };
        this.set(key, item)
    },
    getWithExpiry(key: string) {
        const item = this.get(key);
        const now = new Date();
        if (!item) {
            return null
        } else if (item.expired && now.getTime() > item.expired) {
            this.remove(key);
            return null;
        }
        return item.value;
    }
};
export default storage
