// Remove near-white backgrounds connected to the outside of a product image.
// Interior highlights and enclosed white fabric keep their original opacity.
function clearBackdrop(pixels, width, height) {
    const queue = new Uint32Array(width * height);
    let end = 0;
    function visit(index) {
        const offset = index * 4;
        if (pixels[offset + 3] !== 255) return;
        const light = Math.min(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
        if (light < 241) return;
        pixels[offset + 3] = Math.max(0, (250 - light) * 24);
        queue[end++] = index;
    }
    for (let x = 0; x < width; x++) {
        visit(x);
        visit((height - 1) * width + x);
    }
    for (let y = 0; y < height; y++) {
        visit(y * width);
        visit(y * width + width - 1);
    }
    for (let i = 0; i < end; i++) {
        const index = queue[i];
        if (index >= width) visit(index - width);
        if (index < queue.length - width) visit(index + width);
        if (index % width) visit(index - 1);
        if (index % width < width - 1) visit(index + 1);
    }
    return end;
}

const productPreviews = new Map();
document.addEventListener('load', event => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) ||
        !image.getAttribute('src')?.startsWith('images/products/')) return;

    const source = image.src;
    if (!productPreviews.has(source)) {
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, 720 / Math.max(image.naturalWidth, image.naturalHeight));
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext('2d');
        if (!context) return;
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        let frame;
        try {
            frame = context.getImageData(0, 0, canvas.width, canvas.height);
        } catch {
            return; // Some browsers restrict canvas reads for file:// pages.
        }
        const cleared = clearBackdrop(frame.data, canvas.width, canvas.height);
        if (!cleared || cleared > canvas.width * canvas.height * 0.98) {
            productPreviews.set(source, null);
            return;
        }
        context.putImageData(frame, 0, 0);
        productPreviews.set(source, new Promise(resolve => {
            canvas.toBlob(blob => resolve(blob && URL.createObjectURL(blob)), 'image/png');
        }));
    }
    productPreviews.get(source)?.then(url => {
        if (url && image.src === source && image.isConnected) image.src = url;
    });
}, true);
