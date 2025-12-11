import { useEffect, useState } from "react";
import Loader from "./components/layout/Loader";
import Home from "./pages/Home";
import CustomCursor from "./components/ui/CustomCursor";

function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!loading) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [loading]);

  return (
    <>
      {/* 🔥 Cursor siempre visible */}
      <CustomCursor />

      {/* 🔥 Si está cargando, mostramos Loader. */}
      {loading ? <Loader progress={progress} /> : <Home />}
    </>
  );
}

export default App;
