'use client';
import axiosConfig from "@/utils/axios";

export const postsAPI = () => new Promise(async(resolve, reject) => {
  try {
    const responsive = await axiosConfig({
        method: 'get',
        url:'api/posts'
    }) 
    resolve(responsive);
  } catch (err) {
     reject(err);    
  }
});

export const createPostAPI = ({}) => new Promise(async(resolve, reject) => {
  try {
    const responsive = await axiosConfig({
        method: 'post',
        url:'api/post/create',
        data: {}
    }) 
    resolve(responsive);
  } catch (err) {
     reject(err);    
  }
});

