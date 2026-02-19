export default class AbsenceEntity {
    absenceType: number;
    projectId: string;
    absenceRange: number;

    constructor(absenceType: number, protectId: string, absenceRange: number) {
        this.absenceType = absenceType;
        this.projectId = protectId
        this.absenceRange = absenceRange
    }
}