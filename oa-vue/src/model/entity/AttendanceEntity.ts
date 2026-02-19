import type AttendanceProjectEntity from "@/model/entity/AttendanceProjectEntity";
import type AbsenceEntity from "@/model/entity/AbsenceEntity";

export default class AttendanceEntity {
    date: Date;
    projects: AttendanceProjectEntity[];
    receiveIds: string[];
    carbonIds: string[];
    appendix: string | null;
    absence: AbsenceEntity | null;

    constructor(date: Date, projects: AttendanceProjectEntity[], receiveIds: string[], carbonIds: string[], absence?: AbsenceEntity ,appendix?: string) {
        this.date = date
        this.projects = projects;
        this.receiveIds = receiveIds;
        this.carbonIds = carbonIds;
        this.appendix = appendix ? appendix : null
        this.absence = absence ? absence: null;
    }
}