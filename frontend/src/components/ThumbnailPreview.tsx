type Thumbnail = {
  title: string;
  category: string;
  style: string;
  prompt: string;
  imageBase64: string;
};

interface ThumbnailPreviewProps {
  thumbnail?: Thumbnail | null;
}

const ThumbnailPreview = ({ thumbnail }: ThumbnailPreviewProps) => {
  if (!thumbnail) {
    return (
      <div className="preview empty">
        <p>Your generated thumbnail will appear here.</p>
      </div>
    );
  }

  const imageSrc = `data:image/png;base64,${thumbnail.imageBase64}`;

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = imageSrc;
    link.download = "ai-thumbnail.png";
    link.click();
  };

  return (
    <div className="preview">
      <img src={imageSrc} alt={thumbnail.title} />

      <div className="preview-content">
        <h3>{thumbnail.title}</h3>
        <p>
          <strong>Category:</strong> {thumbnail.category}
        </p>
        <p>
          <strong>Style:</strong> {thumbnail.style}
        </p>

        <details>
          <summary>View AI Prompt</summary>
          <p>{thumbnail.prompt}</p>
        </details>

        <button onClick={handleDownload}>Download Thumbnail</button>
      </div>
    </div>
  );
};

export default ThumbnailPreview;