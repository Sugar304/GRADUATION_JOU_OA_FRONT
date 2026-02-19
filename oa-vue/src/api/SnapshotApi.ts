import https from "@/utils/Https";

export const saveSnapshot = (param: any) => {
    return https.post('/snapshot/save', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getSampleAll = (param: any) => {
    return https.post('/snapshot/getSampleAll', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listSnapshot = (param: any) => {
    return https.post('/snapshot/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}