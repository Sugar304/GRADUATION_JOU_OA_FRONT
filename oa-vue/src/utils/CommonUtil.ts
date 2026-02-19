import {ElLoading} from 'element-plus'
import {getCurrentInstance} from 'vue';

export default class CommonUtil {

    private static timeout: NodeJS.Timeout | number | null = null
    private static loading: any = null

    private static instance = getCurrentInstance();


    public static getBaseUrl() {
        return this.instance?.appContext.config.globalProperties.$proxy
    }

    public static isJSON(str: string): boolean {
        try {
            JSON.parse(str)
            return true
        } catch (err) {
            return false
        }
    }

    public static checkForm(obj1: any, obj2: any) {
        for (const key of Object.keys(obj1)) {

            if (JSON.stringify(obj1[key]) !== JSON.stringify(obj2[key])) {
                return true;
            }
        }
        return false
    }

    public static async inlineCss() {
        const cssFiles = [
            '/path/to/your/styles.css', // Path to your compiled SCSS CSS
            '/path/to/element-plus/theme-chalk/index.css' // Path to Element Plus CSS
        ];
        const cssPromises = cssFiles.map(async (url) => {
            const response = await fetch(url);
            return response.text();
        });
        const cssContents = await Promise.all(cssPromises);
        return cssContents.map(css => `<style>${css}</style>`).join('');
    };

    /**
     * 日期转化
     */
    public static formatDate(date: Date, separator?: string): string {
        if (!date) {
            return ``
        }
        separator = separator || '-'
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0'); // 月份从0开始，所以加1
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');

        return `${year}${separator}${month}${separator}${day} ${hours}:${minutes}:${seconds}`;
    }

    /**
     * 日期转化
     */
    public static formatWithDate(date: Date, separator?: string): string {
        if (!date) {
            return ``
        }
        separator = separator || '-'
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0'); // 月份从0开始，所以加1
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}${separator}${month}${separator}${day}`;
    }

    public static formatDateString(timestamp: string | number): string {
        const date = new Date(timestamp);
        return this.formatDate(date);
    }

    public static formatWithDateString(timestamp: string | number): string {
        const date = new Date(timestamp);
        return this.formatWithDate(date);
    }

    /**
     * 日期转化
     */
    //TODO 做时区转换  导出excel处的也需要进行时区转换
    public static formatUTCDateString(timestamp: string): string {
        const date = new Date(`${timestamp}z`);
        return this.formatDate(date);
    }

    /**
     * 元=>万元
     */
    public static formatMoney(money: number): number {
        if (money) {
            return money / 10000;
        } else {
            return 0;
        }
    }

    /**
     * 日期转化
     */
    public static transferUTCDate(timestamp: string): Date {
        return new Date(`${timestamp}z`)
    }

    public static getUtcDate(year: number, month: number, day: number, hour?: number, minutes?: number, second?: number): Date {
        const date = new Date();
        date.setFullYear(year)
        date.setMonth(month)
        date.setDate(day)
        date.setHours(hour ? hour : 0)
        date.setMinutes(minutes ? minutes : 0)
        date.setSeconds(second ? second : 0)
        return new Date(date.toUTCString())
    }


    public static getDateStr(AddDayCount: number) {
        var dd = new Date();
        dd.setDate(dd.getDate() + AddDayCount);//获取AddDayCount天后的日期
        var y = dd.getFullYear();
        var m = dd.getMonth() + 1;//获取当前月份的日期
        var d = dd.getDate();
        return y + '-' + (m < 10 ? '0' + m : m) + '-' + d;
    }

    public static getDateStart(date: Date) {
        const temp = new Date(date)
        temp.setHours(0)
        temp.setMinutes(0)
        temp.setSeconds(0)
        temp.setMilliseconds(0)
        return temp;
    }

    public static getLastWeek(date: Date) {
        const temp = CommonUtil.getDateStart(date)
        const lastMonday = new Date(temp);
        lastMonday.setDate(temp.getDate() - 7 - (temp.getDay() - 1));
        const lastSunday = new Date(lastMonday);
        lastSunday.setDate(lastMonday.getDate() + 6);
        return [lastMonday, lastSunday];
    }

    public static buildDateWrapper(date: Date) {
        if (date) {
            const cur = new Date(date)
            const startTime = `${cur.getFullYear()}-${(cur.getMonth() + 1).toString().padStart(2, '0')}-01`;
            cur.setMonth(cur.getMonth() + 1, 0)
            const endTime = `${cur.getFullYear()}-${(cur.getMonth() + 1).toString().padStart(2, '0')}-${cur.getDate().toString().padStart(2, '0')}`;
            return [startTime, endTime]
        } else {
            return null
        }
    }

    /**
     * 加载界面
     */

    public static load(flag: boolean, noLimit?: boolean, config?: any) {
        let temp = config || {
            fullscreen: true,
            lock: true,
            background: 'rgba(0, 0, 0, 0.7)'
        }
        if (flag) {
            this.loading = ElLoading.service(temp)
            if (!noLimit) {
                this.timeout = setTimeout(() => {
                    this.loading.close()
                    this.timeout = null
                }, 10000)
            }
        } else {
            this.timeout && clearTimeout(this.timeout)
            this.loading.close()
        }
    }

    /**
     * number转换性别
     * @param row
     * @param column
     * @param cellValue
     * @returns
     */
    public static formatGender(row: number, column: number, cellValue: number) {
        return (cellValue === 1) ? '男' : '女'
    }

    public static formatDocumentVersion(value: number) {
        const parts = value.toString().padStart(6, '0').match(/.{1,2}/g);
        if (value < 100) {
            parts?.unshift('0');
        }

        // 将每部分转换为数字，并确保每部分至少为1
        const formattedParts = parts?.map(part => parseInt(part, 10) || 0).slice(0, 3);

        // 将数组连接成字符串，每部分之间用点分隔
        return `ver ${formattedParts?.join('.')}`;
    }


    public static download(data: Blob, filename: string) {
        const downloadUrl = URL.createObjectURL(data);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        // 清理
        document.body.removeChild(link);
        URL.revokeObjectURL(downloadUrl);
    }

    public static downloadJSON(data: any, filename: string) {
        const jsonData = JSON.stringify(data);
        const blob = new Blob([jsonData], {type: 'application/json'});
        CommonUtil.download(blob, filename)
    }
}