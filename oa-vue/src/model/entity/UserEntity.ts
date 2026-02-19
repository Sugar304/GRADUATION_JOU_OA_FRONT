// src/models/UserView.ts

export class UserView {
    /**
     * 用户ID
     */
    userId: string;

    /**
     * 用户名
     */
    username: string;

    /**
     * 密码
     */
    password: string;

    /**
     * 真实姓名
     */
    realName: string;

    /**
     * 性别
     */
    gender: number;

    /**
     * 年龄
     */
    age: number;

    /**
     * 邮箱
     */
    email: string;

    /**
     * 手机
     */
    telephone: string;

    /**
     * 办公地址
     */
    officeAddress: string;

    /**
     * 家庭住址
     */
    homeAddress: string;

    /**
     * 部门ID
     */
    deptId: number;

    /**
     * 创建时间
     */
    createdTime: Date;

    /**
     * 修改时间
     */
    updatedTime: Date;

    /**
     * 账号状态
     */
    status: number;

    [key: string]: string | number | Date

    constructor(userId: string,
                username: string,
                password: string,
                realName: string,
                gender: number,
                age: number,
                email: string,
                telephone: string,
                officeAddress: string,
                homeAddress: string,
                deptId: number,
                createdTime: Date,
                updatedTime: Date,
                status: number) {
        this.userId = userId;
        this.username = username;
        this.password = password;
        this.realName = realName;
        this.gender = gender;
        this.age = age;
        this.email = email;
        this.telephone = telephone;
        this.officeAddress = officeAddress;
        this.homeAddress = homeAddress;
        this.deptId = deptId;
        this.createdTime = createdTime;
        this.updatedTime = updatedTime;
        this.status = status;
    }
}
