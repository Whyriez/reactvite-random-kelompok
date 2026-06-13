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
    const newData = { id: Date.now(), name, status: true }; // status true = ikut diacak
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

  const clearData = () => {
    if (window.confirm("Yakin ingin menghapus semua data?")) {
      saveToLocal([]);
    }
  };

  return { dataAnggota, addData, removeData, toggleStatus, clearData };
};