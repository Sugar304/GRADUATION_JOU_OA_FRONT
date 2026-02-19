export default class AddProjectEntity {
    projectSerial: string;
    projectName: string;
    lobId: string;
    division: {
        divisionName: string;
        divisionManager: string;
        customerId: string;
        projectType: string;
        startTime: Date | null;
        endTime: Date | null;
        osProgram: string;
        tmpId: string;
        platform: string[];
        oh: string;
        evaluateId: string;
        totalWorkLoad: number;
        currentWorkLoad: number;
        delivery: number;
        nre:number;
        divisionStatus: number;
        exposure: number;
        brief: string;
        contractStatus:number;
        contractType:number;
        sale:string;
        deptId: string;
        presetWorkLoad: number;
        platformWorkLoad: number;
        enableConvert: boolean;
        presetTmp: string;
        rawInvest:number



    };

    constructor(
        projectSerial: string,
        projectName: string,
        lobId: string,
        divisionName: string,
        divisionManager: string,
        customerId: string,
        projectType: string,
        startTime: Date | null,
        endTime: Date | null,
        osProgram: string,
        tmpId: string,
        platform: string[],
        oh: string,
        evaluateId: string,
        totalWorkLoad: number,
        currentWorkLoad: number,
        delivery: number,
        nre:number,
        divisionStatus: number,
        exposure: number,
        brief: string,
        contractStatus:number,
        contractType:number,
        sale:string,
        deptId: string,
        presetWorkLoad: number,
        enableConvert: boolean,
        platformWorkLoad: number,
        presetTmp: string,
        rawInvest: number
    ) {
        this.projectSerial = projectSerial;
        this.projectName = projectName;
        this.lobId = lobId;
        this.division = {
            divisionName,
            divisionManager,
            customerId,
            projectType,
            startTime,
            endTime,
            osProgram,
            tmpId,
            platform,
            oh,
            evaluateId,
            totalWorkLoad,
            currentWorkLoad,
            delivery,
            nre,
            divisionStatus,
            exposure,
            brief,
            contractStatus,
            contractType,
            sale,
            deptId,
            presetWorkLoad,
            enableConvert,
            platformWorkLoad,
            presetTmp,
            rawInvest
        };
    }
}