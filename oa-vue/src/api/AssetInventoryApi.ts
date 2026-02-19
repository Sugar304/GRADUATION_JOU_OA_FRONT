import https from "@/utils/Https";

export const ListAssetinventory = (param: any) => {
    return https.post(`/assetinventory/list`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
