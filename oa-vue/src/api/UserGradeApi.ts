import https from "@/utils/Https";
import storage from "@/utils/Storage";

export const updateUserGrade = (param: any) => {
    return https.post('/userGrade/update', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getUserGradeList = () => {
    return https.get(`/userGrade/list`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const insertUserGrade = (param: any) => {
    return https.post(`/userGrade/insert`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}