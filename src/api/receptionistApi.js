import api from "./axios";

export const getQueue = async (date) => {
  const res = await api.get(`/queue?date=${date}`);
  return res.data;
};

export const updateStatus = async (id, status) => {
  const res = await api.patch(`/queue/${id}`, {
    status,
  });
  return res.data;
};