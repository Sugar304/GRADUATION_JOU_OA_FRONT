import https, {BASEURL} from "@/utils/Https";
import CommonUtil from "@/utils/CommonUtil";
import {ElMessage} from "element-plus";
import axios, {type AxiosResponse} from "axios";
import {Axios} from "axios";
import type {UploadRawFile} from "element-plus/es/components/upload/src/upload";

export const upload = (type: string, param: any) => {
    return https.post(`/file/upload/${type}`, {file: param}, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const uploadFileInChunks = async (type: string, file: UploadRawFile, depend?: string) => {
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
        if (depend) { // 项目文档的文件上传
            form.append('type', type);
            form.append('depend', depend);

            const res = await https.post(
                `/project/file/upload-chunk`, // 动态设置文件类型路径
                form,
                {
                    headers: {'Content-Type': 'multipart/form-data'},
                }
            );
            ress.push(res.data.chunk);
        } else { //wiki文件的上传
            const res = await https.post(
                `/file/upload-chunk/${type}`, // 动态设置文件类型路径
                form,
                {
                    headers: {'Content-Type': 'multipart/form-data'},
                }
            );
            ress.push(res.data.chunk);
        }
    }
    return ress;
};

export const getImg = (fileId: string) => {
    return `${BASEURL}/file/image/${fileId}`
}

export const getVideo = (fileId: string) => {
    return `${BASEURL}/file/stream/${fileId}`
}


export const getPdf = (fileId: string) => {
    return https.get(`/file/pdf/${fileId}`, {
        responseType: 'arraybuffer',  // 设置返回数据类型为 ArrayBuffer
    });
};

export const getWord = (fileId: string) => {
    return https.get(`/file/word/${fileId}`, {
        responseType: 'arraybuffer',  // 设置返回数据类型为 ArrayBuffer
    });
};


export const download = (file: string, callback?: (res: AxiosResponse<any, any>) => void) => {
    return https.post(`/file/download`, file, {
        headers: {
            'Content-Type': 'application/json',
        },
        responseType: 'blob'
    })
        .then((response: AxiosResponse) => {
            if (callback) {
                callback(response)
                return
            }
            const disposition = response.headers['content-disposition'];
            let fileName: string | null = null;

            if (disposition && disposition.includes('filename=')) {
                // 提取文件名
                const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
                const matches = filenameRegex.exec(disposition);
                if (matches != null && matches[1]) {
                    fileName = decodeURIComponent(matches[1].replace(/['"]/g, ''));
                }
            }
            const blob = new Blob([response.data], {type: response.headers['content-type']});
            // 创建下载链接并点击触发下载
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            fileName && link.setAttribute('download', fileName);
            document.body.appendChild(link);
            link.click();
            // 清理 URL 对象
            window.URL.revokeObjectURL(url);
        })
        .catch(error => {
            throw error;
        });
}

export const downloadChunk = async (fileId: string, front: boolean, callback: (cur: number, total: number, fileName: string | null) => void) => {
    let start: number = 0
    let end: number | null = null
    let total: number = 0
    let flag: 0 | 1 | -1 = 0
    let fileName: string | null = null;
    const data: any[] = [];
    const matcher = /bytes (\d+)-(\d+)\/(\d+)/;
    while (true) {
        const res = await https.get(`/file/download-chunk/${fileId}`, {
            headers: {
                'Range': `bytes=${start}-${end ?? ''}`
            },
            responseType: 'blob'
        })
        if (res.status === 206) {
            const header = res.headers
            if (!fileName) {
                const disposition = header['content-disposition'];
                if (disposition && disposition.includes('filename=')) {
                    // 提取文件名
                    const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
                    const matches = filenameRegex.exec(disposition);
                    if (matches != null && matches[1]) {
                        fileName = decodeURIComponent(matches[1].replace(/['"]/g, ''));
                    }
                }
            }
            const contentRange: string = header['content-range']
            if (!contentRange) {
                ElMessage.error("下载错误")
                flag = -1
                return flag
            } else {
                const match = contentRange.match(matcher)
                if (match) {
                    const _start = parseInt(match[1], 10);
                    const _end = parseInt(match[2], 10);
                    total = parseInt(match[3], 10)
                    callback(_end + 1, total, fileName)
                    const blob = await res.data;
                    data.push(blob);
                    if (_end >= total - 1) {
                        flag = 1
                        break
                    }
                    start = _end + 1
                    end = _end + _end - _start
                }
            }
        } else {
            flag = -1
            return flag
        }
    }
    if (front) {
        CommonUtil.download(new Blob(data), (fileName ?? 'hoperun'))
        return flag
    } else {
        return {
            fileName: fileName,
            file: new Blob(data),
        };
    }
}

export const getFile = (file: string) => {
    return https.post(`/file/download`, file, {
        headers: {
            'Content-Type': 'application/json',
        },
        responseType: 'blob'
    })
        .then(response => {
            const disposition = response.headers['content-disposition'];
            let fileName: string | null = null;

            if (disposition && disposition.includes('filename=')) {
                // 提取文件名
                const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
                const matches = filenameRegex.exec(disposition);
                if (matches != null && matches[1]) {
                    fileName = decodeURIComponent(matches[1].replace(/['"]/g, ''));
                }
            }
            const blob = new Blob([response.data], {type: response.headers['content-type']});
            return {
                fileName: fileName,
                file: blob
            };
        })
        .catch(error => {
            throw error;
        });
}

export const delFile = (param: any) => {
    return https.post('/file/delete', param, {
        headers: {
            'Content-Type': 'application/json',
        }
    })
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listFile = (param: any) => {
    return https.post('/file/list', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}

export const listFileOfMine = (param: any) => {
    return https.post('/file/listMine', param)
        .then(response => response.data)
        .catch(error => {
            throw error;
        });
}