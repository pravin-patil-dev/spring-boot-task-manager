import axiosClient from './axiosClient'

export const getTasks = (projectId) => axiosClient.get(`/projects/${projectId}/tasks`)
export const createTask = (projectId, data) => axiosClient.post(`/projects/${projectId}/tasks`, data)
export const updateTask = (projectId, taskId, data) => axiosClient.put(`/projects/${projectId}/tasks/${taskId}`, data)
export const deleteTask = (projectId, taskId) => axiosClient.delete(`/projects/${projectId}/tasks/${taskId}`)
