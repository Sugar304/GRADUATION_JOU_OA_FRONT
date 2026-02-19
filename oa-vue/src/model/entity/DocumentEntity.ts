export default class DocumentEntity {
    documentId: string;
    documentName: string;
    type: string;
    group:{
        groupId: string,
        groupName: string;
    }
    depend: string;
    brief: string;
    link: string;
    labels: any[]
    version: number;
    versionBrief: string;
    fileId: string;
    fileName: string;
    fileType: number;
    fileSize: string;
    updateTime: Date;
    updateUser: {
        userId: string;
        username: string;
        realName: string;
    };
    linkId: string;
    linkName: string;
    remark: string;
    linkUrl: string;
    createdTime: Date;

    constructor(
        documentId: string,
        documentName: string,
        type: string,
        group:{
            groupId: string,
            groupName: string;
        },
        depend: string,
        brief: string,
        link: string,
        labels: any[],
        version: number,
        versionBrief: string,
        fileId: string,
        fileName: string,
        fileType: number,
        fileSize: string,
        updateTime: Date,
        updateUser: {
            userId: string;
            username: string;
            realName: string;
        },
        createdTime:Date,
        linkId: string,
        linkName: string,
        remark: string,
        linkUrl: string,
    ) {
        this.documentId = documentId;
        this.documentName = documentName;
        this.type = type;
        this.group = group;
        this.depend = depend;
        this.brief = brief;
        this.link = link;
        this.labels = labels;
        this.version = version;
        this.versionBrief = versionBrief;
        this.fileId = fileId;
        this.fileName = fileName;
        this.fileType = fileType;
        this.fileSize = fileSize;
        this.updateTime = updateTime;
        this.updateUser = updateUser;
        this.createdTime = createdTime;
        this.linkId = linkId;
        this.linkName = linkName;
        this.remark = remark;
        this.linkUrl = linkUrl
    }
}
