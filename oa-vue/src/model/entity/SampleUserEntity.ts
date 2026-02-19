export default class SampleUserEntity {
    userId: string;
    username: string;
    realName: string;
    deptId: string;

    constructor(userId: string, username: string, realName: string, deptId: string) {
        this.userId = userId;
        this.username = username;
        this.realName = realName;
        this.deptId = deptId;
    }
}