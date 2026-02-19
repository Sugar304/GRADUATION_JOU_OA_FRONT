import https from "@/utils/Https";


export const pageExTmProject = (param: any) => {
    return https.post('/etp/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getSampleExTmProject = (param: any) => {
    return https.post('/etp/getSampleAll', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listExWorkload = (param: any) => {
    return https.post('/etp/listExWorkload', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteExTmProject = (param: any) => {
    return https.post('/etp/delete', param, {
        headers: {
            'Content-Type': 'application/json',
        },
        responseType: 'blob'
    })
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoExTmProject = (param: any) => {
    return https.post(`/etp/info/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateExTmProject = (param: any) => {
    return https.post('/etp/update', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveExTmProject = (param: any) => {
    return https.post('/etp/save', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const preHandle = (param: any) => {
    return https.post('/etp/preHandle', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const importData = (param: any) => {
    return https.post('/etp/import', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveExcel = (param: any) => {
    return https.post('/etp/saveExcel', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}