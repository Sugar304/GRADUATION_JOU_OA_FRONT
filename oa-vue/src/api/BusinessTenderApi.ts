import https from "@/utils/Https";

export const listBusinessTender = (param: any) => {
    return https.post('/business/tender/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const infoBusinessTender = (param: any) => {
    return https.post(`/business/tender/info`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveBusinessTender = (param: string) => {
    return https.post(`/business/tender/save`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateBusinesstender = (param: any) => {
    return https.post(`/business/tender/update`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const winBusinessTender = (param: any) => {
    return https.post('/business/tender/win', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const rejectBusinessTender = (param: any) => {
    return https.post('/business/tender/reject', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
