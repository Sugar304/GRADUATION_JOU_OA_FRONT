import https from "@/utils/Https";

export const listRole = (param: any) => {
    return https.post('/sys/role/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getSampleAllRole = () => {
    return https.post('/sys/role/getSampleAll')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const reset = (param: any) => {
    return https.get(`/user/reset/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoRole = (param: any) => {
    return https.post(`/sys/role/info/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getPermission = (param: any) => {
    return https.post(`/sys/role/getPermission/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getUser = (param: any) => {
    return https.post(`/sys/role/getUser/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateRolePermission = (param: any) => {
    return https.post('/sys/role/updateRolePermission', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveUser = (param: any) => {
    return https.post('/sys/role/saveUser', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteUser = (param: any) => {
    return https.post('/sys/role/deleteUser', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}