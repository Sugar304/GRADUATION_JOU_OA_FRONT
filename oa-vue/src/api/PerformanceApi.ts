import https from "@/utils/Https";

export const listPerformance = (param: any) => {
  return https.post('/performance/list', param)
    .then(response => response.data)
    .catch(error => {
      throw error;
    });
}
export const listPerformanceOfFactor = (year: any,month: any )=> {
  return https.post(`/performance/listPerformanceOfFactor?year=${year}&month=${month}`)
    .then(response => response.data)
    .catch(error => {
      throw error;
    });
}

export const getUserNoPerformance = (param: any) => {
    return https.post('/performance/listUserNoPerformance', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const save = (param: any) => {
    return https.post('/performance/save', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const saveBatch = (param: any) => {
    return https.post('/performance/saveBatch', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}


export const updatePerformance = (param: any) => {
    return https.post('/performance/update', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updatePerformanceBatch = (param: any) => {
    return https.post('/performance/updateBatch', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const deletePrformance = (param: any) => {
    return https.post('/performance/delete', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}