import https from "@/utils/Https";

export const listNiche = (param: any) => {
    return https.post('/niche/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const infoNiche = (param: string) => {
    return https.post(`/niche/info/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateNiche = (param: any) => {
    return https.post(`/niche/update`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const saveNiche = (param: any) => {
    return https.post(`/niche/save`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteNiche = (param: any) => {
    return https.post(`/niche/delete`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
