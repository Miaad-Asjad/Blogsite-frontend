
const API_URL = import.meta.env.VITE_API_BASE_URL || "";

export const getImageUrl = (image) => {
  if (!image) return "/default-blog-image.jpg";

  
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

 
  return `${API_URL}/uploads/${image}`;
};
