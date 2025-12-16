import { useState } from "react";
import { Routes, Route } from "react-router-dom";

// pages
import Feed from "@pages/Feed";
import NavBar from "@components/NavBar";
import Auth from "@pages/Auth";
import Profile from "@pages/Profile";

import RequireAuth from "@components/RequireAuth";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const handleReset = () => {
    setSearchQuery("");
    setActiveFilter("all");
  };

  return (
    <>
      <NavBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onReset={handleReset}
      />
      <Routes>
        <Route
          path="/"
          element={
            <Feed
              searchQuery={searchQuery}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />
          }
        />
        <Route path="/auth" element={<Auth />} />
        <Route
          path="/profile"
          element={
            <RequireAuth>
              <Profile />
            </RequireAuth>
          }
        />
      </Routes>
    </>
  );
}
