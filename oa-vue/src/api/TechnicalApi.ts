import https from "@/utils/Https";

export const listTechnical = (param: any) => {
    return https.post('/technical/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getComponentType = (param: any) => {
    return https.post('/SysComponentType/getSampleAll', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveTechnical = (param: any) => {
    return https.post('/technical/save', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getComponentList = (param: any) => {
    return https.post('/component/getSampleAll', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const saveOrUpdateWithFeatures = (param: any) => {
    return https.post('/component/saveOrUpdateWithFeatures', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
