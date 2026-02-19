export default class AttendanceTaskEntity {
  moduleId: string;
  task: string;
  tracker: string;
  progress: number;
  startTime: Date;
  endTime: Date;
  status: number;
  exposures: string;
  brief: string;

  constructor(
    moduleId: string,
    task: string,
    tracker: string,
    progress: number,
    startTime: Date,
    endTime: Date,
    status: number,
    exposures: string,
    brief: string,
  ) {
    this.moduleId = moduleId;
    this.task = task;
    this.tracker = tracker;
    this.progress = progress;
    this.startTime = startTime;
    this.endTime = endTime;
    this.status = status;
    this.exposures = exposures;
    this.brief = brief;
  }
}
