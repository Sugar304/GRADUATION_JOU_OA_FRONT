import type AttendanceTaskEntity from "@/model/entity/AttendanceTaskEntity";

export default class AttendanceProjectEntity {
    projectId: string | null;
    projectName: string | null;
    invest: number;
    tasks: AttendanceTaskEntity[];

    constructor(
        projectId: string | null,
        projectName: string | null,
        invest: number,
        tasks: AttendanceTaskEntity[]
    ) {
        this.projectId = projectId;
        this.projectName = projectName;
        this.invest = invest;
        this.tasks = tasks;
    }
}
