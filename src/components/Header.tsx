import { Button } from "antd";
import React, { useState } from "react";
import type { Film } from "../App";

interface HeaderProps {
  films: Film[];
  setFilms: React.Dispatch<React.SetStateAction<Film[]>>;
}

export default function Header({ films, setFilms }: HeaderProps) {
  const [input, setInput] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!input.trim()) return;

      const newFilm: Film = {
      id: films.length + 1, 
      code: Date.now(),     
      name: input.trim(),
      time: new Date().toLocaleString("vi-VN"), 
    };

    setFilms([...films, newFilm]);
    setInput("");
  };

  return (
    <div style={{ backgroundColor: "#6C6BCF" }}>

      <div
        style={{
          textAlign: "center",
          padding: "12px 25px",
          backgroundColor: "#6C6BCF",
          color: "#fff",
        }}
      >
        <h1>🎬 Quản lí rạp phim</h1>
        <h5>Quản lí, chỉnh sửa và cập nhật trong hệ thống</h5>
      </div>

  
      <div
        style={{
          textAlign: "center",
          padding: "12px 25px",
          backgroundColor: "#6C6BCF",
        }}
      >
        <form onSubmit={handleSubmit}>
          <input
            value={input}
            onChange={handleChange}
            style={{
              color: "#000",
              width: "60%",
              borderRadius: "10px",
              border: "2px solid gray",
              padding: "5px",
            }}
            type="text"
            placeholder="Nhập tên phim"
          />
          <Button
            htmlType="submit"
            style={{
              marginLeft: "15px",
              backgroundColor: "#4096FF",
              color: "#fff",
            }}
          >
            + Thêm phim
          </Button>
        </form>
      </div>
    </div>
  );
}
