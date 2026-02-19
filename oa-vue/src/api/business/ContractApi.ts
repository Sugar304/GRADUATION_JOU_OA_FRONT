import https from "@/utils/Https";

export const listOpportunity = (param: any) => {
    return https.post(`/contract/list`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getContractOptions = (param: string) => {
    return https.post(`/contract/listOptions/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveContract = (param: any) => {
    return https.post(`/contract/save`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}