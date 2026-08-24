import client from "./client";

export const resumesApi = {
  getAll: async () => {
    const response = await client.get("/resumes");
    return response.data;
  },

  getById: async (id) => {
    const response = await client.get(`/resumes/${id}`);
    return response.data;
  },

  create: async (resumeData) => {
    const response = await client.post("/resumes", resumeData);
    return response.data;
  },

  update: async (id, resumeData) => {
    const response = await client.put(`/resumes/${id}`, resumeData);
    return response.data;
  },

  delete: async (id) => {
    const response = await client.delete(`/resumes/${id}`);
    return response.data;
  },
};