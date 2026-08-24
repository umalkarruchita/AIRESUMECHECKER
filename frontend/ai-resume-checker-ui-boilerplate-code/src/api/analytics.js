import client from "./client";

export const analyticsApi = {
  getAnalytics: async () => {
    const response = await client.get("/analytics");
    return response.data;
  },
};