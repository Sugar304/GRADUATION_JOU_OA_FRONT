import https from "@/utils/Https";

export const infoApprove = (param: any) => {
    return https.post('sys/approve/info', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const confirm = (param: any) => {
    return https.post(`sys/approve/confirm`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const reject = (param: any) => {
    return https.post(`sys/approve/reject`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


