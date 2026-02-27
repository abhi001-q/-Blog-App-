import axios from "axios";

const API_URL = "https://dev.to/api/articles";

const getPost = () => {
  return axios.get(API_URL);
};

export default {
  getPost,
};
