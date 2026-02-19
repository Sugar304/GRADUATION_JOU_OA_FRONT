import https from "@/utils/Https";
import type {UploadRawFile} from "element-plus/es/components/upload/src/upload";

export const getSampleProject = (param: {
    deptId?:string,
    extra: any
}) => {
    return https.post('/project/getSampleAll', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listProjects = (param: any) => {
    return https.post('/project/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listWorkload = (param: any) => {
    return https.post('/project/listWorkload', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listProjectMembers = (divisionId: string, param: any) => {
    return https.post(`/project/listProjectMember/${divisionId}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listProjectNotMembers = (divisionId: string) => {
    return https.post(`/project/listProjectNotMember/${divisionId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const getAttendanceMemberList = (divisionId: string) => {
    return https.post(`/project/getAttendanceMemberList/${divisionId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveProject = (param: any) => {
    return https.post('/project/saveProject', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveMembers = (divisionId: string, param: string[]) => {
    return https.post(`/project/saveMember/${divisionId}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoProject = (projectId: any) => {
    return https.post(`/project/info/${projectId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateProject = (param: any) => {
    return https.post('/project/update', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const checkThreshold = (param: any) => {
    return https.post('/project/checkThreshold', null, {
        params: {
            projectId: param.projectId,
            presetWorkLoad: param.presetWorkLoad
        }
    })
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
};

export const updateTmp = (params: any) => {
    return https.post('/project/updateTmp', null, {
        params: { // 作为查询参数发送
            projectId: params.projectId,
            enable: params.enable,
            tmpId: params.tmpId
        }
    })
}

export const updateEnableConvert = (params: any) =>{
    return https.post('/project/updateEnableConvert', params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const importDelivery = (param: any[]) => {
    return https.post('/project/importDelivery', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteProject = (param: any) => {
    return https.post('/project/delete', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const removeMember = (divisionId: string, param: string[]) => {
    return https.post(`/project/removeMember/${divisionId}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getAllProjectType = () => {
    return https.post('/projectType/getAll')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getAllLob = () => {
    return https.post('/lob/getAll')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getAllDept = (param: any) => {
    return https.post('/dept/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getDivisionsByDivision = (param: any) => {
    return https.get(`/project/getDivisionsByDivision/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getDeptOpts = () => {
    return https.get(`/dept/getDeptOpts`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const getProjectDepts = () => {
    return https.get(`/dept/getProjectDepts`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const getSummary = (param: any) => {
    return https.get(`/project/getSummary/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveSummary = (param: any) => {
    return https.post(`/project/saveSummary`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteDivision = (param: any) => {
    return https.post(`/project/deleteDivision`, param, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getEvaluation = (param: any) => {
    return https.post(`/project/getEvaluation`, param, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteEvaluation = (evaluationId: any) => {
    return https.get(`/project/deleteEvaluation/${evaluationId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const evaluate = (param: any) => {
    return https.post('/project/evaluate', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const evaluateExcel = (param: any) => {
    return https.post('/project/evaluateExcel', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const uploadFileInChunks = async (file: UploadRawFile, depend: string) => {
    const CHUNK_SIZE = 10 * 1024 * 1024; // 每个分片大小为10MB
    const totalChunks = Math.ceil(file.size / CHUNK_SIZE);
    const ress = [];

    for (let chunkNumber = 0; chunkNumber < totalChunks; chunkNumber++) {
        const start = chunkNumber * CHUNK_SIZE;
        const end = Math.min(file.size, start + CHUNK_SIZE);
        const chunk = file.slice(start, end);

        const form = new FormData;
        form.append("file", chunk)
        form.append("fileName", file.name)
        form.append("fileType", file.type)
        form.append("identify", file.uid.toString())
        form.append("chunkNumber", chunkNumber.toString())
        form.append("totalChunks", totalChunks.toString())
        // 上传每一个分片

        const res = await https.post(
            `/project/file/evaluateExcel/${depend}`, // 动态设置文件类型路径
            form,
            {
                headers: {'Content-Type': 'multipart/form-data'},
            }
        );
        ress.push(res.data.chunk);

    }
    return ress;
};

export const isAtt = (divisionId: string, date: Date) => {
    return https.post(`/project/isAtt/${divisionId}`, date)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getAttList = (divisionId: string, dates: Date[]) => {
    return https.post(`/project/listProjectAtt/${divisionId}`, dates)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const att = (divisionId: string, date: Date) => {
    return https.post(`/project/att/${divisionId}`, date)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listManager = (param: any) => {
    return https.post('/project/listManager', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateListManager = (requestData: any) => {
    return https.post('/project/updateListManager', requestData)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export function updateProjectStatus(data: {
    divisionId: string,
    status: number
}) {
    return https.post('/project/updateStatus', data)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getLastWeekInvestView = (param: any) => {
    return https.post(`/project/getLastWeekInvestView`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getCost = (param: any) => {
    return https.post(`/project/getCost`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveCost = (param: any) => {
    return https.post(`/project/saveCost`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const batchArchiveProject = (param: any) => {
    return https.post(`/project/batchArchiveProject`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const deleteBatch = (param: any) => {
    return https.post(`/project/deleteBatch`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateDivisionStatus = (param: any) => {
    return https.post(`/project/updateDivisionStatus`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateContractStatus = (param: any) => {
    return https.post(`/project/updateContractStatus`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const archiveProject = (param: any) => {
    return https.post(`/project/archiveProject`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const exportTransferProjects = (param: any) => {
    return https.post(`/project/exportTransferProjects`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const exportProject = (param: any) => {
    return https.post(`/project/exportProject`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const getTransferManagers = (param: any) => {
    return https.post(`/project/getTransferManagers`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const getAllOh = (param: any) => {
    return https.post('/project/getAllOh')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const addOH = (param: any) => {
    return https.post('/project/saveOH', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const getRealCost = (param: any) => {
    return https.post('/project/getRealCost',param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const setEvaluationUrl = (param: any) => {
    return https.post('/project/setEvaluationUrl',param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const getEvaluationUrl = (divisionId: any) => {
    return https.get(`/project/getEvaluationUrl/${divisionId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveTransferProjectMember = (param: any)=>{
    return https.post('/project/saveTransferProjectMember',param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deleteTransferProjectMembers = (param: any)=>{
    return https.post('/project/deleteTransferProjectMembers',param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const getProjectTransferUsers = (divisionId: string,param:any) => {
    return https.post(`/project/getProjectTransferUsers/${divisionId}`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getTransferProjects = (param: any) => {
    return https.post('/project/getTransferProjects',param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const deleteTransfersByProjectId = (projectId: any) => {
    return https.post(`/project/deleteTransfersByProjectId/${projectId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}