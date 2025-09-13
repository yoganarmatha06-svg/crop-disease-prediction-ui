import { useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { Search } from "lucide-react";

interface PredictionResponse {
  prediction: string;
  confidence: number;
}

const PredictionPage: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchedDisease, setSearchedDisease] = useState<string | null>(null);

  const curingTips: Record<string, string> = {
    "Cashew red rust": "Cashew red rust, caused by the fungus Colletotrichum gloeosporioides, manifests as reddish-brown rust-like patches on leaves, twigs, and nuts. To control its spread, prune and destroy infected plant parts and apply copper-based fungicides like Bordeaux mixture (1%) or copper oxychloride at regular intervals. Ensuring proper spacing between trees and improving air circulation through regular pruning can reduce humidity levels, making conditions unfavorable for fungal growth. Organic treatments such as garlic extract sprays or neem oil applications also provide additional protection. Avoid excessive nitrogen fertilizers, as they promote lush growth, making plants more susceptible to infections.",
    "Cassava brown spot": "Cassava brown spot, caused by the fungus Cercospora vicosae, leads to brown, circular lesions on leaves, ultimately reducing crop yields. The best approach to managing this disease includes using certified disease-free planting materials and rotating cassava with non-host crops like legumes to break the disease cycle. Fungicides containing Mancozeb or Copper oxychloride can effectively control the spread of the infection. Maintaining optimal plant spacing ensures better airflow and reduces humidity levels, which inhibit fungal growth. Additionally, applying organic compost and mulching helps strengthen plant resistance and minimizes soil splash, a key transmission method for the fungus.",
    "Guava scab": "Guava scab, caused by Elsinoë psidii, appears as scabby lesions on leaves, stems, and fruits, leading to reduced fruit quality. Controlling this disease involves regular pruning of infected plant parts and disposing of fallen leaves to prevent fungal spread. Copper-based fungicides such as Bordeaux mixture (1%) or copper oxychloride should be applied every 15 days, especially during wet seasons. Avoid overhead irrigation, as excessive moisture promotes fungal growth. Encouraging natural predators like ladybugs and using neem oil sprays help manage insect vectors that contribute to disease transmission. Additionally, ensuring proper soil nutrition enhances the plant's natural defense mechanisms.",
    "Maize leaf blight": "Maize leaf blight, caused by Exserohilum turcicum (Northern Leaf Blight) or Bipolaris maydis (Southern Leaf Blight), results in elongated, grayish lesions on leaves, reducing photosynthesis and yield. The best preventive measures include planting blight-resistant maize varieties such as Pioneer P1814 or Dekalb DK 8031. Fungicide applications using Mancozeb, Propiconazole, or Azoxystrobin should begin at the early symptom stage to control disease progression. Avoid overhead irrigation to minimize leaf wetness, and practice crop rotation with non-host plants to break the pathogen cycle. Proper nitrogen fertilization and early removal of infected leaves further reduce disease severity.",
    "Maize streak virus": "Maize streak virus (MSV) is transmitted by leafhoppers, causing yellow streaking and stunted growth. To manage MSV, plant resistant maize varieties such as WE1101 and WE3128. Controlling leafhopper populations using insecticides like Imidacloprid or Thiamethoxam is crucial. Intercropping maize with insect-repelling plants like marigold reduces pest populations. Early planting before peak leafhopper seasons helps minimize exposure to the virus. Maintaining weed-free fields is also essential, as weeds serve as alternate hosts for the virus-carrying insects.",
    "Pumpkin powdery mildew": "Pumpkin powdery mildew, caused by Podosphaera xanthii, manifests as white powdery fungal growth on leaves, leading to premature leaf drop and reduced yield. The best control methods include applying sulfur-based fungicides or potassium bicarbonate sprays at the first sign of infection. Neem oil and milk sprays (a mixture of 1 part milk to 9 parts water) also help suppress mildew growth. Proper plant spacing and pruning improve airflow, reducing humidity levels that favor mildew formation. Avoid watering foliage; instead, use drip irrigation or water at the base of plants.",
    "Tomato leaf curl": "Tomato leaf curl, caused by the Tomato Leaf Curl Virus (ToLCV), leads to upward curling of leaves, stunted growth, and reduced yield. Whiteflies transmit the virus, so controlling them using yellow sticky traps, neem oil sprays, or insecticides like Imidacloprid is crucial. Growing resistant tomato varieties such as Arka Rakshak or Anagha reduces disease risk. Removing and destroying infected plants prevents further spread. Intercropping tomatoes with pest-repelling plants like basil or marigold can help reduce whitefly populations.",
    "Tomato septoria": "Tomato septoria, caused by Septoria lycopersici, produces small, dark spots on leaves, leading to premature leaf drop and reduced plant vigor. The best control strategies include applying fungicides containing Chlorothalonil (Daconil) or Mancozeb at early symptom onset. Practicing crop rotation and avoiding overhead watering help reduce disease spread. Using mulch around plants prevents soil splashing, a common method of fungal transmission. Proper pruning to remove lower infected leaves and improve air circulation also minimizes fungal development.",
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!selectedFile) {
      alert("Please select an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      setIsLoading(true);
      const response = await axios.post<PredictionResponse>("http://localhost:8000/predict", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setPrediction(response.data);
    } catch (error) {
      console.error("Error making prediction:", error);
      alert("Prediction failed. Ensure backend is running on port 8000.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const disease = Object.keys(curingTips).find(
      (disease) => disease.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchedDisease(disease || null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 bg-[url('src/assets/close-up-natural-grass.jpg')] bg-cover bg-center opacity-75">
      <Navbar />
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-2xl w-full p-8 bg-white rounded-2xl shadow-lg space-y-6">
          {/* Search Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-center">Search Disease Information</h2>
            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for a disease..."
                  className="w-full border rounded-lg p-2 pl-10"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Search
              </button>
            </form>
          </div>

          {/* Image Upload Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-center">Upload Image for Prediction</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="block w-full border rounded-lg p-2"
              />
              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
                disabled={isLoading}
              >
                {isLoading ? "Predicting..." : "Upload & Predict"}
              </button>
            </form>
          </div>

          {/* Results Section */}
          {(prediction || searchedDisease) && (
            <div className="mt-8 p-4 bg-green-100 rounded-lg">
              <h2 className="text-xl font-semibold">Results:</h2>
              {prediction && (
                <div className="mt-2">
                  <p><strong>Predicted Class:</strong> {prediction.prediction}</p>
                  <p><strong>Confidence:</strong> {(prediction.confidence * 100).toFixed(2)}%</p>
                </div>
              )}
              {(prediction?.prediction || searchedDisease) && !(prediction?.prediction || searchedDisease)?.toLowerCase().includes('healthy') && (
                <div className="mt-4 p-4 bg-yellow-100 rounded-lg">
                  <h3 className="text-lg font-semibold">Curing Tips:</h3>
                  <p>{curingTips[prediction?.prediction || searchedDisease || ""]}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PredictionPage;