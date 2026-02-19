import https from "@/utils/Https";
import type AttendanceEntity from "@/model/entity/AttendanceEntity";

export const clock = (param: AttendanceEntity) => {
    return https.post('/user/attendance', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const replace = (param: any) => {
    return https.post('/user/replace', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const absence = (param: any) => {
    return https.post('/user/absence', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const send2List = ()=>{
    return https.get('attendance/send2List')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const getDeptOpts = (param:any)=>{
    return https.post('dept/getDeptOpts',param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const isAttendance = (param: Date) => {
    return https.post('/user/isAttendance', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const isMonthAttendance = (param: Date) => {
    return https.post('/user/isMonthAttendance', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listUserNotAttendance = (param: any) => {
    return https.post('/attendance/listUserNotAttendance', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listUserReplaceAttendance = (param: any) => {
    return https.post('/attendance/listUserReplaceAttendance', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listUnClocks = () => {
    return https.post('/attendance/listUnClocks')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listProjectNoAtt = (param: Date) => {
    return https.post('/attendance/listProjectNoAttendance', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listMyAttendance = (param: any) => {
    return https.post(`/attendance/listMyAttendance`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listCarbonAttendance = (param: any) => {
    return https.post(`/attendance/listAttendanceOfMine`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listAttendance = (type: string, param: any) => {
    return https.post(`/attendance/list/${type}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listAttendanceInfo = (param: any) => {
    return https.post(`/attendance/listInfo`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listDateAttendance = (param: any) => {
    return https.post(`/attendance/listDateAttendance`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listTmpAttendance = (param: any) => {
    return https.post(`/attendance/listTmpAttendance`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listSampleAttendanceByProject = (param: any) => {
    return https.post(`/attendance/listSampleAttendanceByProject`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listEXAttendanceByUser = (param: any) => {
    return https.post(`/attendance/listEXAttendanceByUser`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listUserInvestRatio = (param: any) => {
    return https.post(`/attendance/listUserInvestRatio`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoAttendance = (param: string) => {
    return https.get(`/attendance/info/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoNextToAttendance = (field: string, type: string, param: any) => {
    return https.post(`/attendance/nextToOf${field}/${type}`, param, {
        headers: {
            'Content-Type': 'application/json',
        }
    })
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const updateAttendanceSelf = (param: any) => {
    return https.post('/attendance/updateSelf', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const overviewAttendance = (type: string, params: any) => {
    return https.post(`/attendance/overview/${type}`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const exportAttendanceByExProject = (param: any) => {
    return https.post('/attendance/export', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const overviewLastWorkDayAttendance = (params: { lobId: any, deptId: any }) => {
    return https.post(`/attendance/overviewLastWorkDay`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const overviewUserInvest = (param?: any) => {
    return https.post(`/attendance/overviewUserInvest`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const exportInvestByProject = (type: string, lobId: string, deptId: string, dates:any) => {
    const params = {
        type: type,
        lobId: lobId || -1, // 如果没有传入 lobId，使用默认值 -1
        deptId: deptId || -1,
        dates:dates

    };

    return https.post(`/attendance/exportInvestByProject`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const countProjectInvest = (params: any) => {
    return https.post(`/attendance/countProjectInvest`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}
export const listResponsibleUsers = (param: any) => {
    return https.post('/attendance/listResponsibleUsers', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        })
}
export const getTransferInfoList = (type:number,param: any) => {
    return https.post(`/attendance/getTransferInfoList/${type}`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        })
}
export const saveTransferUser = (param: any) => {
    return https.post('/attendance/saveTransferUser',param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        })
}
export const updateTransferInfo = (param: any) => {
    return https.post('/attendance/updateTransferInfo',param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        })
}
export const removeTransferUser = (param: any) => {
    return https.post('/attendance/removeTransferUser',param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        })
}

export const getTransferInfo = (transferId: any) => {
    return https.post(`/attendance/getTransferInfo/${transferId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        })
}
export const getTransferCount = () => {
    return https.post(`/attendance/getTransferCount`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        })
}