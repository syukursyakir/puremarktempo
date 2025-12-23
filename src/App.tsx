import React, { Suspense, useState } from "react";
import { Routes, Route } from "react-router-dom";
import BottomNav from "./components/layout/BottomNav";
import Dashboard from "./components/screens/Dashboard";
import ScanScreen from "./components/screens/ScanScreen";
import ResultsScreen from "./components/screens/ResultsScreen";
import HistoryScreen from "./components/screens/HistoryScreen";
import FeedbackScreen from "./components/screens/FeedbackScreen";
import ProfileScreen from "./components/screens/ProfileScreen";

export const FavoritesContext = React.createContext<{
  favorites: Set<string>;
  toggleFavorite: (id: string) => void;
  deletedScans: Set<string>;
  deleteScan: (id: string) => void;
}>({
  favorites: new Set(),
  toggleFavorite: () => {},
  deletedScans: new Set(),
  deleteScan: () => {}
});

function App() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [deletedScans, setDeletedScans] = useState<Set<string>>(new Set());

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const deleteScan = (id: string) => {
    setDeletedScans(prev => new Set(prev).add(id));
    setFavorites(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <FavoritesContext.Provider value={{ favorites, toggleFavorite, deletedScans, deleteScan }}>
        <div className="min-h-screen bg-cream">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/scan" element={<ScanScreen />} />
            <Route path="/results/:id" element={<ResultsScreen />} />
            <Route path="/history" element={<HistoryScreen />} />
            <Route path="/feedback" element={<FeedbackScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
          </Routes>
          <BottomNav />
        </div>
      </FavoritesContext.Provider>
    </Suspense>
  );
}

export default App;
