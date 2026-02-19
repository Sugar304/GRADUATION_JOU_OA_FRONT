import https from "@/utils/Https";


export const listProduct = (param: any) => {
    return https.post('/product/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveProduct = (param: FormData) => {
    return https.post('/product/save', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateProduct = (param: FormData) => {
    return https.post('/product/update', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoProduct = (productId: string) => {
    return https.get(`/product/info/${productId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteProduct = (productIds: number[]) => {
    return https.post('/product/delete', productIds)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
