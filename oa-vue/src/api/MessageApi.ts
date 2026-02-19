import https from "@/utils/Https";


export const getMessage = (param: any) => {
    return https.post('/message/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateMessageRead = (param: any) => {
    return https.post(`/message/updateRead/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const isNewMessage = () => {
    return https.post('/message/isNewMessage')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}