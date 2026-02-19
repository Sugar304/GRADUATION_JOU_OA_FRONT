import https from "@/utils/Https";
import storage from "@/utils/Storage";

export const login = (param: any) => {
    return https.post('/user/login', param)
        .then(response => response.data)
        .catch(error => {
            console.error('登录请求error:', error);
            throw error;
        });
}

export const logout = () => {

    return https.post('/user/logout')
        .then(response => {
            return response.data
        })
        .catch(error => {
            throw error;
        });
}

export const getSampleUser = (param: any[]) => {
    return https.post('/user/getSampleAll', param)
        .then(response => response.data)
        .catch(error => {
            console.error('查询用户error:', error);
            throw error;
        });
}

export const updateSelf = (param: any) => {
    return https.post('/user/updateSelf', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateUser = (param: any) => {
    return https.post('/user/update', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const batchSetUserGrade = (param: any) => {
    return https.post('/user/batchSetUserGrade', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoUser = (param: any) => {
    return https.post(`/user/info/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const changePassword = (param: any) => {
    return https.post('/user/changePassword', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listUsers = (param: any) => {
    return https.post('/user/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveUser = (param: any) => {
    return https.post('/user/save', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getExcelModule = (param: any) => {
    return https.post(`/user/getExcelModule/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const getSaleSampleAll = (param: any[]) => {
    return https.post('/user/getSaleSampleAll', param)
        .then(response => response.data)
        .catch(error => {
            console.error('查询用户error:', error);
            throw error;
        });
}

export const getUserByLob = (param: any) => {
    return https.post(`/user/getUserByLob/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}