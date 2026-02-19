import https from "@/utils/Https";

export const getSampleHardWare = (param: any) => {
    return https.post('/hardware/getSampleAll', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const add = (param: any) => {
    return https.post(`/hardware/add`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}