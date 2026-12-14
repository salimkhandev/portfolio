import { useEffect, useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import About from "./components/About";
import AdminPanel from "./components/AdminPanel";
import FloatingChat from "./components/FloatingChat";
import FloatingContact from "./components/FloatingContact";
import Footer from "./components/Footer";
import Headers from "./components/Headers";
import Home from "./components/Home";
import Login from "./components/Login";
import Projects from "./components/Projects";
import ProtectedRoute from "./components/ProtectedRoute";
import SplashScreen from "./components/SplashScreen";
import UnifiedDashboard from "./components/UnifiedDashboard";
import { AuthProvider } from "./context/AuthContext";
import { ProjectsProvider } from "./context/ProjectsContext";
import { SkillsProvider } from "./context/SkillsContext";

function App() {
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    const splashTimeout = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(splashTimeout);
  }, []);

  return (
    <AuthProvider>
      <ProjectsProvider>
        <SkillsProvider>
          <Router>
            <div className="bg-[#FAFAFA] text-slate-900 relative min-h-screen">
              {showSplash ? (
                <SplashScreen />
              ) : (
                <Routes>
                  <Route path="/login" element={<Login />} />
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <UnifiedDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="/admin" element={<AdminPanel />} />
                  <Route
                    path="/"
                    element={
                      <>
                        <Headers />
                        <main>
                          <Home />
                          <About />
                          <Projects />
                        </main>
                        <Footer />
                        <FloatingChat />
                        <FloatingContact />
                      </>
                    }
                  />
                </Routes>
              )}
            </div>
          </Router>
        </SkillsProvider>
      </ProjectsProvider>
    </AuthProvider>
  );
}

export default App;
