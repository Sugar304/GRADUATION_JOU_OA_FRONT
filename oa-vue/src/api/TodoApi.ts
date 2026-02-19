import https from "@/utils/Https";

export const getTodo = () => {
    return https.post('/todo/list')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const ignoreTodo = (param: any) => {
    return https.post('/todo/ignore', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}