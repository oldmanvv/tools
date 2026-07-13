import axios from "axios";
import { message } from "antd";

const api = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const msg =
      error.response?.data?.detail || error.message || "网络请求失败";
    message.error(msg);
    return Promise.reject(error);
  }
);

export interface Article {
  id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface ArticlePayload {
  title: string;
  content: string;
}

export const articleApi = {
  list: () => api.get<Article[]>("/articles"),
  get: (id: number) => api.get<Article>(`/articles/${id}`),
  create: (data: ArticlePayload) => api.post<Article>("/articles", data),
  update: (id: number, data: Partial<ArticlePayload>) =>
    api.put<Article>(`/articles/${id}`, data),
  delete: (id: number) => api.delete(`/articles/${id}`),
};

export default api;
