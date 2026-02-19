import https from "@/utils/Https";


export const getSampleCategory = (param: any) => {
    return https.post(`/business/category/getSampleAll`, param)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const saveCategory = (param: any) => {
    return https.post(`/business/category/save`, param)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}
