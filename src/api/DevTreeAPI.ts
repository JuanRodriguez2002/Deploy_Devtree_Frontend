import {isAxiosError} from 'axios'
import api from '../config/axios';
import type {  User } from '../types';

interface APIResponse {
    user: User; 
}
export async function getUser() {
     try {
        const {data} = await api<APIResponse>('/user');
        return data.user;
    
    } catch (error) {
      if (isAxiosError(error) && error.response) {
            throw new Error(error.response?.data.error);
      }
    }
}


export async function updateProfile(formData: User) {
     try {
      
        const {data} = await api.patch<APIResponse>('/user', formData);
        return data.user;
    
    } catch (error) {
      if (isAxiosError(error) && error.response) {
        throw new Error(error.response?.data.error);
      }
    }
}

export async function uploadImage(file: File) {
  let formData = new FormData()
  formData.append('file', file)
  try {
      const {data: {image} } : {data: {image: string}}= await api.post('/user/image', formData)
      return image;
    
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response?.data.error);
    }
  }
}

export async function getUserByHandle(handle: string) {
     try {
        const {data} = await api.get<APIResponse>(`/${handle}`);
        return data.user
        ;
    
    } catch (error) {
      if (isAxiosError(error) && error.response) {
        throw new Error(error.response?.data.error);
      }
    }
}

export async function searchByHandle(handle: string) {
     try {
        const {data} = await api.post<string>(`/search`, {handle});
        return data;
    
    } catch (error) {
      if (isAxiosError(error) && error.response) {
        throw new Error(error.response?.data.error);
      }
    }
}

