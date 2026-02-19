import https from "@/utils/Https";

export const listTrain = (param: any) => {
    return https.post('/train/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listMyTrain = (type: string, param: any) => {
    return https.post(`/train/listMyTrain/${type}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const statisticTrain = () => {
    return https.post(`/train/statistic`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listTrainCyclicals = (trbId: string) => {
    return https.post(`/train/listCyclicals/${trbId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listTrainMentor = (trbId: string, param: any) => {
    return https.post(`/train/listMentor/${trbId}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listTrainMember = (trbId: string, param: any) => {
    return https.post(`/train/listMember/${trbId}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listMyTrainMember = (trbId: string, param: any) => {
    return https.post(`/train/listMyMember/${trbId}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const statisticReport = (param: any) => {
    return https.post(`/train/statisticReport`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listTimeoutReport = (param: any) => {
    return https.post(`/train/listTimeoutReport`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listTrainReport = (trbId: string, param: any) => {
    return https.post(`/train/listReport/${trbId}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listMentorTrainReport = (trbId: string, params: any) => {
    return https.post(`/train/listMentorReport/${trbId}`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listMemberTrainReport = (trbId: string) => {
    return https.post(`/train/listMemberReport/${trbId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getTrainOptions = () => {
    return https.post('/train/getTrainOptions')
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getTrainMemberOptions = (val: string) => {
    return https.post(`/train/getTrainMemberOptions/${val}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const exportTrainReport = (trbId: string, param: any) => {
    return https.post(`/train/exportReports/${trbId}`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoTrainBranch = (trainId: string) => {
    return https.post(`/train/infoBranch/${trainId}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveTrainSubject = (params: any) => {
    return https.post(`/train/create`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const launchTrain = (params: any) => {
    return https.post(`/train/launch`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateTrain = (params: any) => {
    return https.post(`/train/update`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const addTrainUser = (params: any) => {
    return https.post(`/train/addUser`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const saveTrainReport = (params: any) => {
    return https.post(`/train/report`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const replaceTrainReport = (params: any) => {
    return https.post(`/train/replace`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const changeTrainReport = (params: any) => {
    return https.post(`/train/change`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const evaluateTrainReport = (params: any) => {
    return https.post(`/train/evaluate`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const reevaluateTrainReport = (params: any) => {
    return https.post(`/train/reevaluate`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const getCourseNum = (params: any) => {
    return https.post(`/train/statistic`, params)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}