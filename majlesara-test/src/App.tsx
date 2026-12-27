import "./index.css";
import "./App.css";
import Header from "./components/Header";
import { HeroSection } from "./components/HeroSection";

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="flex-1">
        <HeroSection heroImageUrl="/HeroBanner.webp" />
      </main>
    </div>
  );
}

export default App;
