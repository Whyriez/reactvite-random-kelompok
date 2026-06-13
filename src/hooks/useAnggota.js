import { useState, useEffect } from "react";

export const useAnggota = () => {
  const [dataAnggota, setDataAnggota] = useState([]);

  useEffect(() => {
    const myData = JSON.parse(localStorage.getItem("dataAnggota")) || [];
    setDataAnggota(myData);
  }, []);

  const saveToLocal = (data) => {
    setDataAnggota(data);
    localStorage.setItem("dataAnggota", JSON.stringify(data));
  };

  const addData = (name) => {
    const newData = { id: Date.now(), name: name.trim(), status: true };
    saveToLocal([...dataAnggota, newData]);
  };

  const removeData = (id) => {
    const filtered = dataAnggota.filter((item) => item.id !== id);
    saveToLocal(filtered);
  };

  const toggleStatus = (id) => {
    const updated = dataAnggota.map((item) =>
      item.id === id ? { ...item, status: !item.status } : item
    );
    saveToLocal(updated);
  };

  // Alert bawaan (window.confirm) sudah dihapus total dari sini
  const clearData = () => {
    saveToLocal([]);
  };

  return { dataAnggota, addData, removeData, toggleStatus, clearData };
};