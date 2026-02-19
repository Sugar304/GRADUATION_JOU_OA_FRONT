import https from "@/utils/Https";
import type Extra from "@/model/common/Extra";

export const getSampleDept = (deptId: string, param: any[]) => {
    return https.post(`/dept/getSampleAll/${deptId}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getDeptByType = (type: number) => {
    return https.post(`/dept/listByType/${type}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getAllDepts = (param: any) => {
    return https.post(`/dept/getAll`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getRelativeDept = (deptId: string) => {
    return https.post('/dept/getRelativeAll', deptId, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getRelativeUser = (deptId: string) => {
    return https.post('/dept/getRelativeUser', deptId, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getDeptTree = (deptId: string) => {
    return https.get(`/dept/tree/${deptId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoDept = (deptId: string) => {
    return https.get(`/dept/info/${deptId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateDept = (form: any) => {
    return https.post(`/dept/update`, form)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveDept = (form: any) => {
    return https.post(`/dept/save`, form)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveDeptMembers = (deptId: string, param: string[]) => {
    return https.post(`/dept/saveDeptMembers/${deptId}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteDept = (form: any) => {
    return https.post(`/dept/delete/${form}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateTree = (param: any) => {
    return https.post(`/dept/updateTree`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getUserListBySkill = (param: any) => {
    return https.post(`/dept/getUserListBySkill/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getDeptOpts = () => {
    return https.post(`/dept/getDeptOpts`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getDeptIdById = (deptId: string, param: any[]) => {
    return https.post(`/dept/getDeptName/${deptId}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}