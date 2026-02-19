import https from "@/utils/Https";


export const importDateByYear = (year: number) => {
    return https.get(`http://timor.tech/api/holiday/year/${year}?type=Y&week=Y`)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const getMonth = (year: number, month: number) => {
    return https.post(`/sys/date/getMonth/${year}/${month}`)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const getLastWorkDay = (date: Date) => {
    return https.post(`/sys/date/getLastWorkDay`, date)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const countWorkDays = (dates: Date[]) => {
    return https.post(`/sys/date/countWorkDays`, dates)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}


export const infoDate = (date: Date) => {
    return https.post(`/sys/date/info`, date)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}

export const updateDateByYear = (year: number, params: any) => {
    return https.post(`/sys/date/updateByYear/${year}`, params)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}


export const updateDateByDay = (params: any) => {
    return https.post(`/sys/date/updateByDay`, params)
        .then((res) => res.data)
        .catch(error => {
            throw error;
        });
}
