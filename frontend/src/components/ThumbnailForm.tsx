import { useState } from "react";
import { generateThumbnail } from "../services/api";

interface ThumbnailFormProps {
  onGenerated: (data: any) => void;
}

const ThumbnailForm = ({ onGenerated }: ThumbnailFormProps) => {
  const [formData, setFormData] = useState({
    title: "",
    category: "Education",
    style: "Bold modern tech"
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const styles = [
    "Bold modern tech",
    "Cinematic dark",
    "Minimal clean",
    "Gaming neon",
    "Luxury premium",
    "Colorful creator style"
  ];

  const categories = [
    "Education",
    "Technology",
    "Finance",
    "Gaming",
    "Fitness",
    "Business",
    "Motivation"
  ];

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      const result = await generateThumbnail(formData);
      onGenerated(result.data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(String(err));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Create AI Thumbnail</h2>

      <form onSubmit={handleSubmit}>
        <label>Video Title</label>
        <input
          type="text"
          name="title"
          placeholder="Example: Learn AI Product Development in 30 Days"
          value={formData.title}
          onChange={handleChange}
        />

        <label>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          {categories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>

        <label>Thumbnail Style</label>
        <select name="style" value={formData.style} onChange={handleChange}>
          {styles.map((style) => (
            <option key={style}>{style}</option>
          ))}
        </select>

        {error && <p className="error">{error}</p>}

        <button disabled={loading}>
          {loading ? "Generating..." : "Generate Thumbnail"}
        </button>
      </form>
    </div>
  );
};

export default ThumbnailForm;