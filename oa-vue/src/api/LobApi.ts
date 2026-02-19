import https from "@/utils/Https";

export const listLob = () => {
    return https.post('/lob/getAll')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listUsageLob = (param: Date[]) => {
    return https.post('/lob/getUsageLob', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoLob = (lobId: any) => {
    return https.post(`/lob/info/${lobId}`, lobId)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
