import React from "react";
import { useSelector } from "react-redux";
import CategoryCard from "./CategoryCard";
import SearchBar from "./SearchBar";

export default function Dashboard() {
  const data = useSelector((s) => s.dashboard);
  return (
    <div>
      <SearchBar />
      <div className="grid" style={{ marginTop: 8 }}>
        {data.categories.map((cat) => (
          <CategoryCard key={cat.id} category={cat} />
        ))}
      </div>
    </div>
  );
}