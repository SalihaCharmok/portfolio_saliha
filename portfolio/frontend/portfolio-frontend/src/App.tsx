import { Routes, Route } from "react-router-dom"
import HomePage from "@/pages/HomePage"
import ImpressumPage from "@/pages/ImpressumPage"
import DatenschutzPage from "@/pages/DatenschutzPage"
import NotFoundPage from "@/pages/NotFoundPage"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/impressum" element={<ImpressumPage />} />
      <Route path="/datenschutz" element={<DatenschutzPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
