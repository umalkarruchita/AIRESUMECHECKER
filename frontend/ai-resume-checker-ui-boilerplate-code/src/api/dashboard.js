import client from "./client";

export const dashboardApi = {
  getDashboard: async () => {
    const response = await client.get("/dashboard");
    return response.data;
  },
};