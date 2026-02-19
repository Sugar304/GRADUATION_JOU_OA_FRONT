import https from "@/utils/Https";

export const getLabels = () => {
    return https.get(`/label/getSampleLabels`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveLabel = (param: any) => {
    return https.post(`/label/save`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}