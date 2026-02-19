import type SampleUserEntity from "@/model/entity/SampleUserEntity";

export default class fileEntity {
    fileId: string;
    fileName: string;
    fileType: string;
    fileSize: string;
    createdTime: Date;
    createdUser: SampleUserEntity;
    brief: string;

    constructor(fileId: string, fileName: string, fileType: string, fileSize: string, createdTime: Date, createdUser: SampleUserEntity, brief: string) {
        this.fileId = fileId;
        this.fileName = fileName;
        this.fileType = fileType;
        this.fileSize = fileSize;
        this.createdTime = createdTime;
        this.createdUser = createdUser;
        this.brief = brief;
    }
}