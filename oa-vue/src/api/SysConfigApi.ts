import https from "@/utils/Https";

export const listConfig = (param: any) => {
    return https.post('/sys/config/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoConfig = (key: string) => {
    return https.post(`/sys/config/info/${key}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateConfig = (param: any) => {
    return https.post('/sys/config/update', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}