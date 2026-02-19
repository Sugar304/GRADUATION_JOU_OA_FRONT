import https from "@/utils/Https";


export const saveTransfer = (param: any) => {
    return https.post('/transfer/save', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const  getTransferList = (param: any) => {
    return https.post('/transfer/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const confirmTransfer = (param: string) => {
    return https.post(`/transfer/confirm/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const repealTransfer = (param: string) => {
    return https.post(`/transfer/repeal/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoTransfer = (param: string) => {
    return https.post(`/transfer/info/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

