"use client";

import { useState } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, X } from "lucide-react";
import { uploadImageBrand } from "@/actions/brand/upload-image-action";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function UploadBrandImage({ defaultImage }: { defaultImage?: string }) {
    const [preview, setPreview] = useState(defaultImage ?? "");
    const [loading, setLoading] = useState(false);

    async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        setLoading(true);
        const form = new FormData();
        form.append("file", file);
        try {
            const res = await uploadImageBrand(form);
            setPreview(res.image);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col gap-3">
            <input type="hidden" name="logo" value={preview} />

            <Card className="border-dashed">
                <CardContent className="flex h-48 flex-col items-center justify-center gap-3">
                    {preview ? (
                        <Image src={preview} alt="Logo de la marca" width={200} height={200} className="h-full w-full object-contain" />
                    ) : loading ? (
                        <Loader2 className="size-8 animate-spin text-muted-foreground" />
                    ) : (
                        <ImagePlus className="size-10 text-muted-foreground" />
                    )}

                    <Button variant="outline" size="sm" asChild disabled={loading}>
                        <label className="cursor-pointer">
                            {preview ? "Cambiar imagen" : "Seleccionar imagen"}
                            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
                        </label>
                    </Button>
                    {!preview && <p className="text-xs text-muted-foreground">PNG, JPG o GIF (máx. 5 MB)</p>}
                </CardContent>
            </Card>

            {preview && (
                <Button variant="outline" size="sm" type="button" onClick={() => setPreview("")}>
                    <X />
                    Quitar imagen
                </Button>
            )}
        </div>
    );
}
