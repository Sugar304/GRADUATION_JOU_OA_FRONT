import https from "@/utils/Https";
export const getSampleOSProgram = (param: any) => {
    return https.post('/osProgram/getSampleAll', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}