import React, { useState } from "react";
import { Button, Input, Modal, Card } from "antd";
import type { Film } from "../App";

interface HeaderProps {
  films: Film[];
  setFilms: React.Dispatch<React.SetStateAction<Film[]>>;
}

export default function Body({ films, setFilms }: HeaderProps) {
  const [isModalOpenEdit, setIsModalOpenEdit] = useState(false);
  const [isModalOpenDelete, setIsModalOpenDelete] = useState(false);

  const [filmsEdit, setFilmsEdit] = useState<Film | null>(null);
  const [editValue, setEditValue] = useState("");

  const showModalDelete = (record: Film) => {
    setFilmsEdit(record);
    setIsModalOpenDelete(true);
  };

  const handleOkDelete = () => {
    if (filmsEdit) {
      setFilms((prev) => prev.filter((element) => element.id !== filmsEdit.id));
    }
    setIsModalOpenDelete(false);
  };

  const handleCancelDelete = () => setIsModalOpenDelete(false);

  const handleOkEdit = () => {
    if (filmsEdit) {
      setFilms((prev) =>
        prev.map((b) =>
          b.id === filmsEdit.id ? { ...b, name: editValue } : b
        )
      );
    }
    setIsModalOpenEdit(false);
  };

  const handleCancelEdit = () => setIsModalOpenEdit(false);

  const showModalEdit = (record: Film) => {
    setFilmsEdit(record);
    setEditValue(record.name);
    setIsModalOpenEdit(true);
  };

  return (
    <div style={{ backgroundColor: "#6C6BCF", height:"100vh" }}>
      <div
        style={{
          textAlign: "center",
          padding: "12px 25px",
          backgroundColor: "#6C6BCF",
          color: "#fff",
        }}
      >
        <h3> 🎬 Danh sách phim trong rạp</h3>
        <p>{films.length} phim</p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          padding: "20px",
        }}
      >
        {films.map((film) => (
          <Card
            key={film.id}
            title={film.name}
            variant="outlined" 
            style={{ borderRadius: "10px" }}
            actions={[
              <Button type="link" onClick={() => showModalEdit(film)}>
                ✏️ Sửa
              </Button>,
              <Button danger type="link" onClick={() => showModalDelete(film)}>
                🗑️ Xoá
              </Button>,
            ]}
          >
            <p>Thêm lúc: {film.time}</p>
          </Card>
        ))}
      </div>


      <Modal
        title="Xác nhận xoá"
        open={isModalOpenDelete}
        onOk={handleOkDelete}
        onCancel={handleCancelDelete}
        okText="Xoá"
        cancelText="Huỷ"
      >
        <p>Bạn có chắc muốn xoá không?</p>
      </Modal>

 
      {filmsEdit && (
        <Modal
          title="Sửa"
          open={isModalOpenEdit}
          onOk={handleOkEdit}
          onCancel={handleCancelEdit}
          okText="Sửa"
          cancelText="Huỷ"
        >
          <Input
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
          />
        </Modal>
      )}
    </div>
  );
}