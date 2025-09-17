import React, { useState } from "react";
import WidgetCard from "./WidgetCard";
import AddWidgetModal from "./AddWidgetModal";

export default function CategoryCard({ category }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="category-card">
      <h3>{category.title}</h3>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div style={{ color: "#6b7280", fontSize: 13 }}>{category.widgets.length} widgets</div>
        <button className="add-btn" onClick={() => setOpen(true)}>+ Add Widget</button>
      </div>

      <div className="widgets">
        {category.widgets.map((w) => (
          <WidgetCard key={w.id} widget={w} categoryId={category.id} />
        ))}
      </div>

      {open && <AddWidgetModal categoryId={category.id} onClose={() => setOpen(false)} />}
    </div>
  );
}