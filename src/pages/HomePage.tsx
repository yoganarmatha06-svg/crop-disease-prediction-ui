import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function HomePage() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false); 

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); 
  }, []);

  const handleGetStarted = () => {
    if (isLoggedIn) {
      navigate("/predictionPage"); 
    } else {
      navigate("/login", { state: { from: "/predictionPage" } }); 
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-blue-200">
      <Navbar />
      <main className="flex-1 flex items-center justify-center bg-[url('src/assets/crop1.jpg')] bg-cover bg-center opacity-75">
        <div className="container mx-auto p-8 text-center">
        <p className="text-grey-900 text-lg leading-relaxed mb-8">
            Our Crop Disease Prediction System is an advanced AI-powered solution designed to help farmers and agricultural experts detect diseases in crops with high accuracy. Using cutting-edge machine learning and deep learning algorithms, the system analyzes images of crop leaves to identify potential diseases early, allowing for timely intervention and improved crop health.
          </p>
          <p className="text-grey-900 text-lg leading-relaxed mb-8">
            Simply upload an image of a crop leaf, and our model will predict the disease, providing valuable insights to prevent further damage. This tool aims to enhance precision farming and contribute to a more sustainable agricultural future.
          </p>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-lg" onClick={handleGetStarted}>
            Get Started
          </button>
        </div>
      </main>
    </div>
  );
}


