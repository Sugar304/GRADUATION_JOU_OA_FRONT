export class SampleProject {
    projectId: string;
    projectName: string;
    divisionId: string;
    divisionName: string;
    projectDivisionName: string;
    projectManagerId: string;
    projectManagerName: string;
    divisionStatus: bigint|number

    constructor(projectId: string, projectName: string, projectManagerId: string, projectManagerName: string, divisionId: string, divisionName: string, projectDivisionName: string, divisionStatus: bigint) {
        this.projectId = projectId;
        this.projectName = projectName;
        this.divisionId = divisionId;
        this.divisionName = divisionName;
        this.projectDivisionName = projectDivisionName;
        this.projectManagerId = projectManagerId;
        this.projectManagerName = projectManagerName;
        this.divisionStatus = divisionStatus;
    }
}
