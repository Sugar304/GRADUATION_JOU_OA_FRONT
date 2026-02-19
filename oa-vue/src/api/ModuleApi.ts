import https from "@/utils/Https";

export const getAllModule = () => {
    return https.post('/module/getAll')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

// 新增和修改
export const saveModule = (module: any) => {
    return https.post('/attendance/sys/addCheckinModule', module)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


//s删除
export const deleteModule = (moduleId: any) => {
    return https.delete(`/attendance/sys/deleteCheckinModule/${moduleId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


// 根据id获取
export const getModuleById = (moduleId: any) => {
    return https.post(`/attendance/sys/getModuleById/${moduleId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

//获取全部
export const getAllModuleList = () => {
    return https.post('/attendance/sys/getAllModuleList')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
