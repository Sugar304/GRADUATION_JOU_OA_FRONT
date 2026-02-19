import https, {BASEURL} from "@/utils/Https";

export const saveDocument = (projectId: string, param: any) => {
    return https.post(`/document/saveProjectDocument/${projectId}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getDocument = (type: string, param: any) => {
    return https.post(`/document/list/${type}`,  param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoDocument = (documentId: string) => {
    return https.post(`/document/info/${documentId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteDocument = (documentId: string) => {
    return https.post(`/document/delete/${documentId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoWithVersion = (param: any) => {
    return https.post(`/document/infoWithVersion`,  param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const listDocumentVersion = (param: any) => {
    return https.post(`/document/listDocumentVersion`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoDocumentVersion = (param: any) => {
    return https.post(`/document/infoDocumentVersion`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getMaxVersion = (documentId: string) => {
    return https.post(`/document/getMaxVersion/${documentId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateDocument = (param: any) => {
    return https.post(`/document/update`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateVersion = (param: any) => {
    return https.post(`/document/updateVersion`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateDocumentWithFile = (param: any) => {
    return https.post(`/document/updateDocumentWithFile`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const updateOldVersion = (param: FormData) => {
    return https.post(`/document/updateVersion`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getGruops = (param: any[]) => {
    return https.post('/sysgroup/getGruops', param)
        .then(response => response.data)
        .catch(error => {
            console.error('查询用户error:', error);
            throw error;
        });
}

export const addZiGroup = (groupName:any,superId:any) => {
    return https.post(`/sysgroup/addZiGroup?groupName=${groupName}&&superId=${superId}`)
        .then(response => response.data)
        .catch(error => {
            console.error('添加分组error:', error);
            throw error;
        });
}

export const addGenGroup = (groupName:any) => {
    return https.post(`/sysgroup/addGenGroup?groupName=${groupName}`)
        .then(response => response.data)
        .catch(error => {
            console.error('添加分组error:', error);
            throw error;
        });
}

export const deleteGroup = (groupId: string) => {
    return https.post(`/sysgroup/deleteGroup/${groupId}`)
        .then(response => response.data)
        .catch(error => {
            console.error('删除分组error:', error);
            throw error;
        });
}

export const editGroup = (groupName:any,groupId:any) => {
    return https.post(`/sysgroup/editGroup?groupName=${groupName}&&groupId=${groupId}`)
        .then(response => response.data)
        .catch(error => {
            console.error('删除分组error:', error);
            throw error;
        });
}

export const saveWiki = (param: any) => {
    return https.post(`/document/wiki/saveWiki`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateWiki = (param: any) => {
    return https.post(`/document/wiki/updateWiki`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteProjectDocument = (documentId: string | number) => {
    return https.post(`/document//deleteProjectDocument/${documentId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteDocuments = (documentIds: any[]) => {
    return https.post(`/document/delete`, documentIds)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
