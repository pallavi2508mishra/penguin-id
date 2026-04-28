import { NavLink, Outlet } from "react-router-dom";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/classify", label: "By Traits" },
  { to: "/anatomy", label: "Anatomy" },
  { to: "/identify", label: "Image ID" },
  { to: "/species", label: "Species" },
];

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border">
        <nav className="container flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center gap-2 font-display font-extrabold text-lg">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
              🐧
            </span>
            <span>PenguinID</span>
          </NavLink>
          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    cn(
                      "px-3 py-2 rounded-full text-sm font-medium transition-smooth",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-soft"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:hidden border-t border-border">
          <ul className="container flex gap-1 overflow-x-auto py-2">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    cn(
                      "whitespace-nowrap px-3 py-1.5 rounded-full text-sm font-medium transition-smooth",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border py-8 mt-16">
        <div className="container text-center text-sm text-muted-foreground">
          PenguinID · A student-friendly penguin classification tool
        </div>
      </footer>
    </div>
  );
};

export default Layout;
