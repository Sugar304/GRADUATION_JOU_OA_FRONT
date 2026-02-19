export default class DateConstants {
    public static readonly DATE_WORK: { label: string, type: string, color: string, fontColor: string } = {
        label: '工作日',
        type: 'primary',
        color: '#ecf5ff',
        fontColor: '#40b3ff'
    };
    public static readonly DATE_REST: { label: string, type: string, color: string, fontColor: string } = {
        label: '休息日',
        type: 'warning',
        color: '#fdf6ec',
        fontColor: '#e6a23c'
    };

    public static readonly DATE_VACATION: (label: string) => {
        label: string,
        type: string,
        color: string,
        fontColor: string
    } = (label: string) => {
        return {
            label: label,
            type: 'success',
            color: '#7ff1df',
            fontColor: '#8881a2'
        }
    }

    public static readonly DATE_TRANSFER: { label: string, type: string, color: string, fontColor: string } = {
        label: '调休',
        type: 'danger',
        color: '#ff8264',
        fontColor: '#ffffff'
    };
}