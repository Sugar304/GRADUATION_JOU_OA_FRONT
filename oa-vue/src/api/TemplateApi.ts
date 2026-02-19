import https from "@/utils/Https";


export const getTemplateList = () => {
    return https.post('/template/list')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getTemplateInfo = (param: any) => {
    return https.post(`/template/infoTemplate`, param, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveTemplate = (param: any) => {
    return https.post(`/template/saveTemplate`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveTable = (param: any) => {
    return https.post(`/template/saveTable`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const getTableData = (param: any) => {
    return https.post(`/template/infoTable`, param, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateTableData = (param: any) => {
    return https.post(`/template/updateTableData`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}