export default class PermissionEntity {
    permissionId: string;
    permissionSerial: string;
    permissionName: string;
    url: string;
    brief: string;
    status: boolean

    constructor(
        permissionId: string,
        permissionSerial: string,
        permissionName: string,
        url: string,
        brief: string,
        status: boolean
    ) {
        this.permissionId = permissionId;
        this.permissionSerial = permissionSerial;
        this.permissionName = permissionName;
        this.url = url;
        this.brief = brief
        this.status = status;
    }

}
