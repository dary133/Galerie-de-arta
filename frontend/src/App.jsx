import { Route, Routes } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import PublicGalleryPage from "./pages/PublicGalleryPage.jsx";
import PublicArtworkDetailPage from "./pages/PublicArtworkDetailPage.jsx";
import ClothesPage from "./pages/ClothesPage.jsx";
import ArtworkDetailPage from "./pages/ArtworkDetailPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>

        {/* Public routes */}

        <Route path="/home" element={<HomePage />} />

        <Route
          path="/gallery"
          element={<PublicGalleryPage />}
        />

        <Route
          path="/gallery/:id"
          element={<PublicArtworkDetailPage />}
        />

        <Route path="/clothes" element={<ClothesPage />} />

        <Route path="/about" element={<AboutPage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route path="/register" element={<RegisterPage />} />

        {/* Protected routes */}

        <Route element={<ProtectedRoute />}>

          <Route path="/" element={<GalleryPage />} />

          <Route
            path="/my-artworks"
            element={<GalleryPage />}
          />

          <Route
            path="/artworks/:id"
            element={<ArtworkDetailPage />}
          />

        </Route>

        <Route path="*" element={<NotFoundPage />} />

      </Route>
    </Routes>
  );
}