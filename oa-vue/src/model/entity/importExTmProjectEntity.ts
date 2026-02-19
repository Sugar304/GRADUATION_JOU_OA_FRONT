export class importExTmProjectEntity {
    tmpSerial: string //项目编号
    tmpName: string // 项目名称
    lobId: string //事物领域
    projectManager: string //项目经理
    projectType: string //项目类别
    amount: number //预算总计
    manpower: number //人力统计
    personMonthUnit: number //人月统计
    procureCost: number //采购成本
    impleCost: number //实施成本
    subcontractCost: number //分包成本
    startTime: string //项目开始时间
    endTime: string //项目结束时间
    projectStatus: string //项目状态

    constructor(
        tmpSerial: string,
        tmpName: string,
        lobId: string,
        projectManager: string,
        projectType: string,
        amount: number,
        manpower: number,
        personMonthUnit: number,
        procureCost: number,
        impleCost: number,
        subcontractCost: number,
        startTime: string,
        endTime: string,
        projectStatus: string
){
    this.tmpSerial = tmpSerial;
    this.tmpName = tmpName;
    this.lobId = lobId;
    this.projectManager = projectManager;
    this.projectType = projectType;
    this.amount = amount;
    this.manpower = manpower;
    this.personMonthUnit = personMonthUnit;
    this.procureCost = procureCost;
    this.impleCost = impleCost;
    this.subcontractCost = subcontractCost;
    this.startTime = startTime;
    this.endTime = endTime;
    this.projectStatus = projectStatus;
}

}