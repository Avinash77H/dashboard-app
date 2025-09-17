import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addWidget } from "../features/dashboard/dashboardSlice";
import { v4 as uuidv4 } from "uuid";

export default function AddWidgetModal({ categoryId, onClose }) {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const submit = () => {
    if (!name) return;
    const widget = { id: uuidv4(), name, text };
    dispatch(addWidget({ categoryId, widget }));
    onClose();
  };

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="modal">
        <h4>Add widget</h4>
        <input placeholder="Widget name" value={name} onChange={(e) => setName(e.target.value)} />
        <textarea placeholder="Widget text (optional)" value={text} onChange={(e) => setText(e.target.value)} />
        <div className="controls">
          <button className="add-btn" onClick={submit}>Add</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </>
  );
}