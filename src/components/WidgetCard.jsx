import React from "react";
import { useDispatch } from "react-redux";
import { removeWidget } from "../features/dashboard/dashboardSlice";

export default function WidgetCard({ widget, categoryId }) {
  const dispatch = useDispatch();
  return (
    <div className="widget-card">
      <button className="remove" onClick={() => dispatch(removeWidget({ categoryId, widgetId: widget.id }))}>×</button>
      <h4>{widget.name}</h4>
      <p>{widget.text}</p>
    </div>
  );
}