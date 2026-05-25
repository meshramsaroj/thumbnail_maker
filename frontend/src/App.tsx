import { useState } from "react";
import ThumbnailForm from "./components/ThumbnailForm";
import ThumbnailPreview from "./components/ThumbnailPreview";
import "./index.css";

function App() {
  const [thumbnail, setThumbnail] = useState(null);

  return (
    <main className="app">
      <section className="hero">
        <p className="badge">React + Express + MongoDB + OpenAI</p>
        <h1>AI YouTube Thumbnail Maker</h1>
        <p>
          Generate high-converting YouTube thumbnail concepts using AI.
        </p>
      </section>

      <section className="layout">
        <ThumbnailForm onGenerated={setThumbnail} />
        <ThumbnailPreview thumbnail={thumbnail} />
      </section>
    </main>
  );
}

export default App;