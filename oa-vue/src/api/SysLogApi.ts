import https from "@/utils/Https";

export const listLog = (param: any) => {
    return https.post('/sys/log/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}