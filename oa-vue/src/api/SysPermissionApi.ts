import https from "@/utils/Https";

export const listPermission = (param: any) => {
    return https.post('/sys/permissions/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getPermissions = (param: any) => {
    return https.post(`/sys/permissions/getPermissions`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoPermission = (param: any) => {
    return https.post(`/sys/permissions/info/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const updatePermission = (param: any) => {
    return https.post(`/sys/permissions/update`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const savePermission = (param: any) => {
    return https.post(`/sys/permissions/save`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getGroups = () => {
    return https.post('/sys/permissions/getScope')
        .then(response => response.data)
        .catch(error => {
            console.error('查询用户error:', error);
            throw error;
        });
}