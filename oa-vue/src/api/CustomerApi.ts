import https from "@/utils/Https";
import type Extra from "@/model/common/Extra";

export const getSampleCustomer = (param: any) => {
    return https.post('/customer/getSampleAll', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveCustomer = (param: any) => {
    return https.post('/customer/save', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listCustomer = (param: any) => {
    return https.post('/customer/list',param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoCustomer = (param: any) => {
    return https.post(`/customer/info/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateCustomer = (param: any) => {
    return https.post('/customer/update', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteCustomer = (param: any) => {
    return https.post(`/customer/delete`, param, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}