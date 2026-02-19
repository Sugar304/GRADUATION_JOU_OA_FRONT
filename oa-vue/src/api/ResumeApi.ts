import https from "@/utils/Https";
import type {UploadRawFile} from "element-plus/es/components/upload/src/upload";


export const uploadFileInChunks = async (file: UploadRawFile) => {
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
            `/resume/file/upload-chunk`, // 动态设置文件类型路径
            form,
            {
                headers: {'Content-Type': 'multipart/form-data'},
            }
        );
        ress.push(res.data.chunk);
    }
    return ress;
};

export const saveResume = (param: any) => {
    return https.post(`/resume/save`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const infoResume = (param: string) => {
    return https.post(`/resume/info/${param}`)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const updateResume = (param: any) => {
    return https.post(`/resume/update`, param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}