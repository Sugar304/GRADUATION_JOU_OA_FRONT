import https from "@/utils/Https";
import type {UploadRawFile} from "element-plus/es/components/upload/src/upload";

export const listRecord = (param: any) => {
    return https.post(`/record/list`,param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}