export default class AddExTmProjectEntity {
    lobId: string
    sale: string;
    customer: string | null;
    tmpSerial: string;
    tmpName: string;
    projectType: number | null;
    osProgram: string | null;
    projectManager: string;
    startTime: Date;
    endTime: Date;
    projectStatus: string;
    personMonthUnit: number;
    amount: number;
    manpowerCost: number;
    procureCost: number;
    impleCost: number;
    subcontractCost: number;
    manpower: number;
    personMonth: number;

    constructor(
        lobId: string,
        sale: string,
        customer: string | null,
        tmpSerial: string,
        tmpName: string,
        projectType: number | null,
        osProgram: string | null,
        projectManager: string,
        startTime: Date,
        endTime: Date,
        projectStatus: string,
        personMonthUnit: number,
        amount: number,
        manpowerCost: number,
        procureCost: number,
        impleCost: number,
        subcontractCost: number,
        manpower: number,
        personMonth: number,
    ) {
        this.lobId = lobId;
        this.sale = sale;
        this.customer = customer;
        this.tmpSerial = tmpSerial;
        this.tmpName = tmpName;
        this.projectType = projectType;
        this.osProgram = osProgram;
        this.projectManager = projectManager;
        this.startTime = startTime;
        this.endTime = endTime;
        this.projectStatus = projectStatus;
        this.personMonthUnit = personMonthUnit;
        this.amount = amount;
        this.manpowerCost = manpowerCost;
        this.procureCost = procureCost;
        this.impleCost = impleCost;
        this.subcontractCost = subcontractCost;
        this.manpower = manpower;
        this.personMonth = personMonth;
    }
}