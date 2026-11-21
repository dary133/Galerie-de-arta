import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import ArtworkDetailPage from "./pages/ArtworkDetailPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<GalleryPage />} />
        <Route path="/artworks/:id" element={<ArtworkDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}