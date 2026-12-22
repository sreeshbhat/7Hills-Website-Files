export function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => resolve(event.target.result);
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

export function compressImageDataUrl(dataUrl, maxDim = 1400, quality = 0.82) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export async function uploadImageFile(file) {
  if (!file) throw new Error('No file selected.');
  if (file.size > 10 * 1024 * 1024) {
    throw new Error(`"${file.name}" exceeds the 10MB limit.`);
  }

  const rawDataUrl = await readFileAsDataURL(file);
  let finalUrl = '';

  try {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: file.name,
        dataUrl: rawDataUrl
      })
    });

    const result = await res.json().catch(() => null);
    if (res.ok && result?.success && result?.url) {
      finalUrl = result.url;
    } else if (res.status >= 400 && result?.error) {
      throw new Error(result.error);
    }
  } catch (serverErr) {
    console.warn('[7Hills Upload] Server upload unavailable, compressing locally:', serverErr.message);
    finalUrl = await compressImageDataUrl(rawDataUrl);
  }

  if (!finalUrl) {
    finalUrl = await compressImageDataUrl(rawDataUrl);
  }

  return finalUrl;
}
