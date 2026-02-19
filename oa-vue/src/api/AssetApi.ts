import https from "@/utils/Https";

export const listAsset = (param: any) => {
    return https.post('/assets/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getRegions = () => {
    return https.post('/assets/getRegions')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getSerials = () => {
    return https.post('/assets/getSerials')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getAssetProjects = (param:string) => {
    return https.post(`/assets/getAssetProjects/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoAsset = (param: string) => {
    return https.post(`/assets/info/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getSerialNumber = (param: string) => {
    return https.post(`/assets/getSerialNumber/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateAsset = (param: any) => {
    return https.post(`/assets/update`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const saveAsset = (param: any) => {
    return https.post(`/assets/save`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteAsset = (param: any) => {
    return https.post(`/assets/delete`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

//获取用户-挂账人
export const getSampleOrderUser = () => {
    return https.post('/assets/getAssetsUserList')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


