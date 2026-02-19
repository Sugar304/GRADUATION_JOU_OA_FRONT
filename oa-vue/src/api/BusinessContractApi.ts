import https from "@/utils/Https";


export const listContracts = (param: any) => {
    return https.post(`/business/contract/list`, param)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const overviewContracts = (param: any) => {
    return https.post(`/business/contract/overview`, param)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const infoContracts = (contractId: string) => {
    return https.post(`/business/contract/info/${contractId}`)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const updateContracts = (param: any) => {
    return https.post(`/business/contract/update`, param)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const signContracts = (param: any) => {
    return https.post(`/business/contract/sign/${param}`)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const abandonContracts = (param: any) => {
    return https.post(`/business/contract/abandon/${param}`)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}


export const listForecasts = (contractId: string, param: any) => {
    return https.post(`/business/contract/listForecast/${contractId}`, param)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const listSampleForecast = (contractId: string, param: any) => {
    return https.post(`/business/contract/listSampleForecast/${contractId}`, param)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const getSampleForecast = (contractId: string, param: any) => {
    return https.post(`/business/contract/getSampleAll/${contractId}`, param)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const saveForecast = (param: any) => {
    return https.post(`/business/contract/saveForecast`, param)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const deleteForecast = (param: string[]) => {
    return https.post(`/business/contract/deleteForecast`, param)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}


export const saveWithOpport = (param: any) => {
    return https.post(`/business/category/saveWithOpport`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}