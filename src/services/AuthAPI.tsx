'use client';
import axiosConfig from "@/utils/axios";
import { TypeLogin, TypeRegister } from "@/utils/type";

export const loginAPI = (payload: TypeLogin) => new Promise(async (resolve, reject) => {
    try {
        const responsive = await axiosConfig({
            method: 'post',
            url: 'api/login',
            data: payload
        })
        resolve(responsive);
    } catch (err) {
        reject(err);
    }
});

export const registerAPI = (payload: TypeRegister) => new Promise(async (resolve, reject) => {
    try {
        const responsive = await axiosConfig({
            method: 'post',
            url: 'api/post/create',
            data: payload
        })
        resolve(responsive);
    } catch (err) {
        reject(err);
    }
});
