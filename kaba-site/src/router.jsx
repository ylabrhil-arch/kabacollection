import { createContext, useContext, useEffect, useState } from "react";

export const RouterContext = createContext({ path: "/", navigate: () => {} });
export const useRouter = () => useContext(RouterContext);

export function RouterProvider({ children }) {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = (to) => {
    if (to !== window.location.pathname) {
      history.pushState(null, "", to);
    }
    setPath(to);
  };

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

/* Scroll to a home-page section; navigates home first if needed. */
export function useGoToSection() {
  const { path, navigate } = useRouter();

  return (id) => {
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    if (path === "/" || document.getElementById(id)) {
      scroll();
      history.pushState(null, "", id === "hero" ? "/" : `/${id}`);
    } else {
      navigate(id === "hero" ? "/" : `/${id}`);
      // wait for home sections to mount
      requestAnimationFrame(() => requestAnimationFrame(scroll));
    }
  };
}
