import { PortfolioItem } from "../types";

// Canvas-based image compression utility to prevent local storage quota overflow & lag
export const compressDataUrl = async (
  dataUrlOrUrl: string,
  maxDimension = 950,
  quality = 0.68
): Promise<string> => {
  // If it's an external HTTP/HTTPS unsplash URL or small SVG, return as is
  if (!dataUrlOrUrl.startsWith("data:image/") && !dataUrlOrUrl.startsWith("blob:")) {
    return dataUrlOrUrl;
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      let width = img.width;
      let height = img.height;

      // Downscale if exceeds max dimension
      if (width > maxDimension || height > maxDimension) {
        if (width > height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d", { alpha: false });

      if (!ctx) {
        resolve(dataUrlOrUrl);
        return;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, width, height);

      // Export as efficient compressed JPEG
      const compressedDataUrl = canvas.toDataURL("image/jpeg", quality);
      
      // Return compressed version if smaller, else original
      if (compressedDataUrl.length < dataUrlOrUrl.length || width < img.width) {
        resolve(compressedDataUrl);
      } else {
        resolve(dataUrlOrUrl);
      }
    };
    img.onerror = () => resolve(dataUrlOrUrl);
    img.src = dataUrlOrUrl;
  });
};

export const compressFile = async (
  file: File,
  maxDimension = 950,
  quality = 0.68
): Promise<string> => {
  const objectUrl = URL.createObjectURL(file);
  try {
    let width = 0;
    let height = 0;
    let source: CanvasImageSource;

    if ("createImageBitmap" in window) {
      try {
        const bitmap = await createImageBitmap(file);
        width = bitmap.width;
        height = bitmap.height;
        source = bitmap;
      } catch {
        const img = document.createElement("img");
        img.src = objectUrl;
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error("Image decode failed"));
        });
        width = img.width;
        height = img.height;
        source = img;
      }
    } else {
      const img = document.createElement("img");
      img.src = objectUrl;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Image decode failed"));
      });
      width = img.width;
      height = img.height;
      source = img;
    }

    let targetWidth = width;
    let targetHeight = height;
    if (width > maxDimension || height > maxDimension) {
      if (width > height) {
        targetHeight = Math.round((height * maxDimension) / width);
        targetWidth = maxDimension;
      } else {
        targetWidth = Math.round((width * maxDimension) / height);
        targetHeight = maxDimension;
      }
    }

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext("2d", { alpha: false });

    if (!ctx) {
      throw new Error("Canvas context failed");
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(source, 0, 0, targetWidth, targetHeight);

    if ("close" in source && typeof (source as ImageBitmap).close === "function") {
      (source as ImageBitmap).close();
    }

    return canvas.toDataURL("image/jpeg", quality);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
};

// Batch optimizes all items currently stored in memory/localStorage
export const optimizeAllPortfolioItems = async (
  items: PortfolioItem[]
): Promise<{ optimizedItems: PortfolioItem[]; totalSavedKb: number }> => {
  let initialTotalLength = 0;
  let newTotalLength = 0;

  const optimizedItems = await Promise.all(
    items.map(async (item) => {
      initialTotalLength += (item.imageUrl || "").length;
      const optimizedMainUrl = await compressDataUrl(item.imageUrl, 950, 0.68);
      newTotalLength += optimizedMainUrl.length;

      let optimizedImages: string[] = [];
      if (item.images && item.images.length > 0) {
        optimizedImages = await Promise.all(
          item.images.map(async (imgUrl) => {
            initialTotalLength += (imgUrl || "").length;
            const opt = await compressDataUrl(imgUrl, 950, 0.68);
            newTotalLength += opt.length;
            return opt;
          })
        );
      } else {
        optimizedImages = item.images || [];
      }

      return {
        ...item,
        imageUrl: optimizedMainUrl,
        images: optimizedImages,
      };
    })
  );

  const savedBytes = Math.max(0, initialTotalLength - newTotalLength);
  const totalSavedKb = Math.round(savedBytes / 1024);

  return { optimizedItems, totalSavedKb };
};
