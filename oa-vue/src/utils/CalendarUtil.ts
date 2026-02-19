export const isToday = (data: any): boolean => {
    const date = (new Date(data.date));
    date.setHours(0, 0, 0, 0)
    const now = new Date();
    now.setHours(0, 0, 0, 0)
    return date.getTime() === now.getTime();
};

export const isCurrentMonth = (data: any): boolean => {
    return data.type === 'current-month';
}

export const isBefore = (data: any): boolean => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1); // 获取昨天的日期
    // 将日期转换为毫秒数并比较
    return data.date.getTime() <= yesterday.getTime();
};

export function isAfterMonth(date1: Date, date2: Date) {
    // 将日期转换为 Date 对象
    const d1 = new Date(date1);
    const d2 = new Date(date2);

    // 获取 d1 的年份和月份
    const year1 = d1.getFullYear();
    const month1 = d1.getMonth(); // 月份从 0 开始，所以 1 月是 0，2 月是 1，以此类推

    // 获取 d2 的年份和月份
    const year2 = d2.getFullYear();
    const month2 = d2.getMonth();

    // 比较年份和月份
    // 如果 d2 的年份大于 d1 的年份，或者年份相同但 d2 的月份大于 d1 的月份
    return year2 > year1 || (year2 === year1 && month2 >= month1);
}