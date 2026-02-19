import https from "@/utils/Https";

export const listBusinessOpport = (param: any) => {
    return https.post('/business/opport/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const infoBusiness = (param: string) => {
    return https.post(`/business/opport/info/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateBusinessOpport = (param: any) => {
    return https.post(`/business/opport/update`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateBusinessBatch = (param: any) => {
    return https.post(`/business/updateBatch`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const saveBusinessOpport = (param: any) => {
    return https.post(`/business/opport/save`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const getFirmList = (param: any) => {
    return https.post(`/sysfirm/selectAll`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveDemandBatch = (param: any) => {
    return https.post('/business/opport/saveDemand', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const getProgressList = (param: any) => {
    return https.post(`/business/opport/getProgress`, param, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveProjectProgress = (param: any) => {
    return https.post(`/business/opport/saveProgress`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const toContract = (param: any) => {
    return https.post('/business/opport/toContract', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const toTender = (param: any) => {
    return https.post('/business/opport/toTender', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listDemand = (param1: string, param2: any) => {
    return https.post(`/business/opport/listDemand/${param1}`, param2)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteDemand = (param: any) => {
    return https.post(`/business/opport/deleteDemand`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
