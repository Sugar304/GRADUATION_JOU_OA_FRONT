export default class ExTmProjectEntity {
    tmpId: string;
    lob: {
        lobId: string;
        lobSerial: string;
        lobName: string;
        lobDirection: any; // 使用 any 来简化示例，但建议使用更具体的类型
    };
    sale: {
        userId: string;
        username: string;
        realName: string;
    }
    customer: {
        customerId: string;
        customerName: string;
    }
    tmpSerial: string;
    tmpName: string;
    projectType: {
        projectType: number;
        projectTypeName: string;
    }
    projectManager: {
        userId: string;
        username: string;
        realName: string;
    }
    startTime: Date;
    endTime: Date;
    projectStatus: string;
    amount: number;
    manpower: number;
    personMonth: number;
    personMonthUnit: number;
    manpowerCost: number;
    procureCost: number;
    impleCost: number;
    subcontractCost: number;
    division: any;
    createdUser:any;
    createdTime: any

    constructor(
        tmpId: string,
        lob: {
            lobId: string;
            lobSerial: string;
            lobName: string;
            lobDirection: any;
        },
        sale: {
            userId: string;
            username: string;
            realName: string;
        },
        customer: {
            customerId: string;
            customerName: string;
        },
        tmpSerial: string,
        tmpName: string,
        projectType: {
            projectType: number;
            projectTypeName: string;
        },
        projectManager: {
            userId: string;
            username: string;
            realName: string;
        },
        startTime: Date,
        endTime: Date,
        projectStatus: string,
        amount: number,
        manpower: number,
        personMonth: number,
        personMonthUnit: number,
        manpowerCost: number,
        procureCost: number,
        impleCost: number,
        subcontractCost: number,
        createdUser:any,
        createdTime:any

    ) {
        this.tmpId = tmpId;
        this.lob = lob;
        this.sale = sale;
        this.customer = customer;
        this.tmpSerial = tmpSerial;
        this.tmpName = tmpName;
        this.projectType = projectType;
        this.projectManager = projectManager;
        this.startTime = startTime;
        this.endTime = endTime;
        this.projectStatus = projectStatus;
        this.amount = amount;
        this.manpower = manpower;
        this.personMonth = personMonth;
        this.personMonthUnit = personMonthUnit;
        this.manpowerCost = manpowerCost;
        this.procureCost = procureCost;
        this.impleCost = impleCost;
        this.subcontractCost = subcontractCost;
        this.createdUser = createdUser;
        this.createdTime = createdTime;
    }
}