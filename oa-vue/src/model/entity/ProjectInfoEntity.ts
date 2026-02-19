export default class ProjectInfoEntity {
    projectId: string;
    projectSerial: string;
    projectName: string;
    lobId: string;
    divisionNum: number;
    division: {
        divisionId: string;
        divisionName: string;
        divisionManager: number;
        deptId: string;
        customerId: string;
        tmpId: string;
        platform: number[];
        osProgram: string;
        oh: string;
        evaluateId: string;
        exposure: number;
        delivery: number;
        nre: number;
        totalWorkLoad: number;
        currentWorkLoad: number;
        invest?: number;
        rawInvest?: number;
        startTime: Date | null;
        endTime: Date | null;
        archive: boolean;
        createdTime: any;
        createdUser: any;
        updateTime: Date | null;
        divisionType: number;
        divisionStatus: number;
        summary: {
            summaryId: string,
            summary: string,
            delivery: number,
            exposure: boolean,
            exposureType: number[],
            exposureLevel: number,
            exposureStatement: string,
            createdTime: string,
            solution: string
        };
        brief: string;
        contractStatus: number;
        contractType: number;
        paymentProgress: number;
        sale: string;
        // 加权工作量阈值（加权人月）
        presetWorkLoad: number;
        platformWorkLoad:number;
        enableConvert: boolean;
        presetTmp: string;

    };

    constructor(
        projectId: string,
        projectSerial: string,
        projectName: string,
        lobId: string,
        divisionNum: number,
        division: {
            divisionId: string;
            divisionName: string;
            divisionManager: number;
            deptId: string;
            customerId: string;
            tmpId: string;
            platform: number[];
            osProgram: string;
            oh: string;
            evaluateId: string;
            exposure: number;
            delivery: number;
            nre: number;
            totalWorkLoad: number;
            currentWorkLoad: number;
            invest?: number;
            startTime: Date | null;
            endTime: Date | null;
            archive: boolean;
            createdTime: any;
            createdUser: any;
            updateTime: Date | null;
            divisionType: number;
            divisionStatus: number;
            summary: {
                summaryId: string,
                summary: string,
                delivery: number,
                exposure: boolean,
                exposureType: number[],
                exposureLevel: number,
                exposureStatement: string,
                solution: string,
                createdTime: string
            };
            brief: string;
            contractStatus: number;
            contractType: number;
            paymentProgress: number;
            sale: string;
            presetWorkLoad: number;
            platformWorkLoad: number;
            presetTmp: string;
            enableConvert: boolean;
            rawInvest:number

        }
    ) {
        this.projectId = projectId;
        this.projectSerial = projectSerial;
        this.projectName = projectName;
        this.lobId = lobId;
        this.divisionNum = divisionNum;
        this.division = division;


    }

}