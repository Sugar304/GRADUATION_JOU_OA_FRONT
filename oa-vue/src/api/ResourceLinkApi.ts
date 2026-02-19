import https from "@/utils/Https";

export const resourceLinkList = (params: any) =>{
    return https.post(`/resourcelink/list`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const resourceLinkInfo = (linkId: string) =>{
    return https.get(`/resourcelink/info/${linkId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const resourceLinkSave = (params: any) =>{
    return https.post(`/resourcelink/save`,params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const resourceLinkUpdate = (params: any) =>{
    return https.post(`/resourcelink/update`,params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const resourceLinkDelete = (params: any) =>{
    return https.post(`/resourcelink/delete`,params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const resourceLinkCreators = () =>{
    return https.get(`/resourcelink/creators`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const groups = () => {
    return https.get('/resourcelink/groups')
        .then(response => response.data)
        .catch(error => {
            console.error('查询用户error:', error);
            throw error;
        });
}
export const getGroups = (param: any[]) => {
    return https.post('/sysgrouplink/getGroups', param)
        .then(response => response.data)
        .catch(error => {
            console.error('查询用户error:', error);
            throw error;
        });
}


export const addZiGroup = (groupName:any,superId:any) => {
    return https.post(`/sysgrouplink/addZiGroup?groupName=${groupName}&&superId=${superId}`)
        .then(response => response.data)
        .catch(error => {
            console.error('添加分组error:', error);
            throw error;
        });
}

export const addGenGroup = (groupName:any) => {
    return https.post(`/sysgrouplink/addGenGroup?groupName=${groupName}`)
        .then(response => response.data)
        .catch(error => {
            console.error('添加分组error:', error);
            throw error;
        });
}

export const editGroup = (groupName:any,groupId:any) => {
    return https.post(`/sysgrouplink/editGroup?groupName=${groupName}&&groupId=${groupId}`)
        .then(response => response.data)
        .catch(error => {
            console.error('删除分组error:', error);
            throw error;
        });
}

export const deleteGroup = (groupId: string) => {
    return https.post(`/sysgrouplink/deleteGroup/${groupId}`)
        .then(response => response.data)
        .catch(error => {
            console.error('删除分组error:', error);
            throw error;
        });
}
