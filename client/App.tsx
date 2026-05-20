import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom";
import VAREOZ_Editor from "@/pages/VAREOZ_Editor";

export default function App() {
  return (
    <BrowserRouter>
      <header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="mx-auto max-w-screen-xl flex items-center gap-1 px-4 py-3 text-sm">
          <Link to="/" className="font-semibold mr-4">Proyecto</Link>
          <NavLink to="/" className={({ isActive }) => "px-3 py-1.5 rounded-md " + (isActive ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted/60")}>VAREOZ - Editor</NavLink>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<VAREOZ_Editor />} />
      </Routes>
    </BrowserRouter>
  );
}
