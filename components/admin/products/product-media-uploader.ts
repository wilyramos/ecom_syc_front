// File: frontend/components/admin/products/product-media-uploader.ts
// Adaptador: conecta el módulo de medios genérico con el backend de productos.
// Si cambia el endpoint, solo se toca este archivo.

import { uploadImage } from "@/actions/product/upload-image-action";
import type { MediaUploadResult } from "@/components/media";

export async function uploadProductImages(files: File[]): Promise<MediaUploadResult[]> {
    const formData = new FormData();
    files.forEach((file) => formData.append("images", file));

    const result = await uploadImage(formData);
    return result.images.map((url: string) => ({ url }));
}
