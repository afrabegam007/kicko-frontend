import { LanguageProvider } from "./context/LanguageContext";
import AppRoutes from "./routes";
import KickoChatbot from "./components/KickoChatbot";
import "./index.css";

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <AppRoutes />
      </div>

      {/* AI Chatbot */}
      <KickoChatbot />
    </LanguageProvider>
  );
}

export default App;