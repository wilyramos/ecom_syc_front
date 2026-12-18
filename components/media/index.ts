// File: frontend/components/media/index.ts
// Punto de entrada público del módulo de medios.

export { default as MediaManager } from "./MediaManager";
export type { MediaManagerProps } from "./MediaManager";
export { default as MediaDropzone } from "./MediaDropzone";
export { default as MediaGrid } from "./MediaGrid";
export { default as MediaLibrary } from "./MediaLibrary";
export { useMediaManager } from "./useMediaManager";
export { DEFAULT_CONSTRAINTS, validateFiles } from "./validate";
export type {
    MediaItem,
    MediaStatus,
    MediaUploader,
    MediaUploadResult,
    MediaLibraryItem,
    MediaConstraints,
} from "./types";
