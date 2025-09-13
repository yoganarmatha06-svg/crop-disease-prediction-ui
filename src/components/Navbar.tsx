import { Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string | null }>({ name: null });

  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    const token = localStorage.getItem("token");

    if (token && storedName) {
      setUser({ name: storedName });
    } else {
      setUser({ name: null });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    setUser({ name: null });
    navigate("/home");
  };

  return (
    <nav className="bg-red-200 p-4 flex justify-between items-center border-b">
      <div className="flex items-center space-x-2">
        <Home className="h-6 w-6 text-primary" onClick={() => navigate("/home")}/>
        <h1 className="text-xl font-bold">Crop Disease Prediction</h1>
      </div>
      <div className="space-x-4 flex items-center">
        {user.name ? (
          <>
            <span className="font-semibold text-gray-700">{user.name}</span>
            <button className="bg-red-500 text-white px-4 py-2 rounded-lg" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg" onClick={() => navigate("/login")}>
              Sign In
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg" onClick={() => navigate("/signup")}>
              Sign Up
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
