import fileEntity from "@/model/entity/FileEntity";
import type SampleUserEntity from "@/model/entity/SampleUserEntity";

export default class DocumentVersionEntity {
    versionId: string;
    documentId: string;
    version: string;
    file: fileEntity;
    brief: string;
    createdTime: Date;
    createdUser: SampleUserEntity;
    updateTime: Date;
    updateUser: SampleUserEntity;

    constructor(versionId: string, documentId: string, version: string, file: fileEntity, brief: string, createdTime: Date, createdUser: SampleUserEntity, updateTime: Date, updateUser: SampleUserEntity) {
        this.versionId = versionId;
        this.documentId = documentId;
        this.version = version;
        this.file = file;
        this.brief = brief;
        this.createdTime = createdTime;
        this.createdUser = createdUser;
        this.updateTime = updateTime;
        this.updateUser = updateUser;
    }
}