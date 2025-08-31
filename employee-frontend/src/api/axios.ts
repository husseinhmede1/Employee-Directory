import axios from "axios";

const employeeApi = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/employees` || "http://localhost:3000/employees",
});

export const setupAxiosInterceptors = (setLoading: (value: boolean) => void) => {
  employeeApi.interceptors.request.use(config => {
    setLoading(true);
    return config;
  }, error => {
    setLoading(false);
    return Promise.reject(error);
  });

  employeeApi.interceptors.response.use(response => {
    setLoading(false);
    return response;
  }, error => {
    setLoading(false);
    return Promise.reject(error);
  });
};

export default employeeApi;
