import { Route, Routes } from "react-router-dom";
import AdminNav from "./profile-nav/AdminNav";


export default function MainNav() {
  return (
    <Routes>

      <Route path="/admin/*" element={<AdminNav />} />
    
    </Routes>
  )
}
