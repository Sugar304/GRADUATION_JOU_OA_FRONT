import https from "@/utils/Https";

export const getRoleId = (param: any) => {
    return https.get(`/sys/role/user/getRoleId/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}