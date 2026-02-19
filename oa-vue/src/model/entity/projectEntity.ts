export default class ProjectEntity {
    projectId: string | null;
    projectSerial: string | null;
    projectName: string | null;
    lobId: string | null;
    projectManager: string | null;
    projectType: string | null;
    startTime: string | null;
    endTime: string | null;
    totalWorkLoad: number;
    currentWorkLoad: number;
    evaluateId: string | null;
    createTime: string | null;
    updateTime: string | null;
    projectStatus: number;
    brief: string | null;
  
    constructor(
      projectId: string | null = null,
      projectSerial: string | null = null,
      projectName: string | null,
      lobId: string | null = null,
      projectManager: string | null = null,
      projectType: string | null = null,
      startTime: string | null = null,
      endTime: string | null = null,
      totalWorkLoad: number = 0,
      currentWorkLoad: number = 0,
      evaluateId: string | null = null,
      createTime: string | null = null,
      updateTime: string | null = null,
      projectStatus: number = 0,
      brief: string | null = null
    ) {
      this.projectId = projectId;
      this.projectSerial = projectSerial;
      this.projectName = projectName;
      this.lobId = lobId;
      this.projectManager = projectManager;
      this.projectType = projectType;
      this.startTime = startTime;
      this.endTime = endTime;
      this.totalWorkLoad = totalWorkLoad;
      this.currentWorkLoad = currentWorkLoad;
      this.evaluateId = evaluateId;
      this.createTime = createTime;
      this.updateTime = updateTime;
      this.projectStatus = projectStatus;
      this.brief = brief;
    }
  }