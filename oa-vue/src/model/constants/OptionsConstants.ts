
export const AbsenceTypeOptions: {
    absenceType: number;
    absenceName: string;
}[] = [
    {absenceType: 9, absenceName: "调休"},
    {absenceType: 1, absenceName: "年假"},
    {absenceType: 2, absenceName: "事假"},
    {absenceType: 3, absenceName: "病假"},
    {absenceType: 4, absenceName: "护理假"},
    {absenceType: 5, absenceName: "婚嫁"},
    {absenceType: 6, absenceName: "产假"},
    {absenceType: 7, absenceName: "丧假"},
    {absenceType: 8, absenceName: "工伤假"}
];

export const AttendanceTimeOptions: string[] = [
    '09:00:00',
    '12:00:00',
    '13:30:00',
    '17:30:00',
    '20:30:00'
];

export const AbsenceRangeOptions: {
    id: number
    startTime: string;
    endTime: string;
}[] = [
    {id: 1, startTime: '09:00', endTime: '17:30'},
    {id: 2, startTime: '09:00', endTime: '12:00'},
    {id: 3, startTime: '13:30', endTime: '17:30'},
];

export const UserStatusOptions: {
    code: number;
    label: string;
}[] = [
    {code: -1, label: '禁用'},
    {code: 0, label: '离职'},
    {code: 1, label: '在职'},
    // {code: 2, label: '借调'}
];

export const DateStatusOptions: {
    code: number;
    label: string;
}[] = [
    {code: 0, label: '工作日'},
    {code: 1, label: '休息日'},
    {code: 2, label: '假期'},
    {code: 3, label: '调休'}
];

export const AssetsStatusOptions: {
    code: number;
    label: string;
}[] = [
    { code: 0, label: "正常" },
    { code: 1, label: "待处理" },
    { code: 2, label: "转出" },
    { code: 3, label: "修理" },
    { code: 5, label: "报废" },
    { code: 6, label: "退还客户" },
    { code: 7, label: "退库" },
    { code: -1, label: "废弃" }
];

export const  InventoryStatus: {
    code: number;
    label: string;
}[] = [
    { code: 0, label: "正常" },
    { code: 1, label: "其它" },
];


