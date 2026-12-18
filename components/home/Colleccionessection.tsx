import { getActiveCollections } from "@/src/services/collection-service";
import StoreSection from "@/components/store/StoreSection";
import SectionHeader from "@/components/store/SectionHeader";
import ColleccionesCarousel from "./ColleccionesCarousel";

export default async function ColleccionesSection() {
    const collections = await getActiveCollections();
    if (!collections || collections.length === 0) return null;

    return (
        <StoreSection tone="muted">
            <SectionHeader title="Colecciones" actionHref="/colecciones" />
            <ColleccionesCarousel collections={collections} />
        </StoreSection>
    );
}
