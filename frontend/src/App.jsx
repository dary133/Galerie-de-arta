
import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import ClothesPage from "./pages/ClothesPage.jsx";
import ArtworkDetailPage from "./pages/ArtworkDetailPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/" element={<GalleryPage />} />
        <Route path="/gallery" element={<Navigate to="/" replace />} />
        <Route path="/clothes" element={<ClothesPage />} />
        <Route path="/artworks/:id" element={<ArtworkDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
