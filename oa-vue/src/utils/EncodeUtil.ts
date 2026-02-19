import {ref} from "vue";
import Constants from "@/model/constants/Constants";
import CryptoJS from 'crypto-js';



// 生成随机 IV
export function generateIV() {
    return CryptoJS.lib.WordArray.random(16); // 生成 16 字节 IV
}

export function encryptPassword(password: string) {
    // 生成随机 IV
    let iv = generateIV();

    // 使用 AES 加密（CBC 模式，PKCS7 填充）
    const encrypted = CryptoJS.AES.encrypt(password, Constants.PASSWORD_KEY, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
    });

    // 将加密内容和 IV 转换成 Base64 进行传输
    const encryptedPassword = encrypted.toString();  // Base64 编码的密文
    const base64IV = iv.toString(CryptoJS.enc.Base64);  // Base64 编码的 IV

    // 返回加密密码和 IV（IV 需要传输到后端）
    return {encryptedPassword, base64IV};
}