// components/home/CategoriasDestacadasWrapper.tsx
import { getAllSubcategories } from "@/src/services/categorys";
import CategoriasDestacadas from "./CategoriasDestacadas";
import StoreSection from "@/components/store/StoreSection";
import SectionHeader from "@/components/store/SectionHeader";

export default async function CategoriasDestacadasWrapper() {
    const categories = await getAllSubcategories();
    if (!categories?.length) return null;

    return (
        <StoreSection>
            <SectionHeader title="Categorías" actionHref="/categorias" />
            <CategoriasDestacadas categorias={categories} />
        </StoreSection>
    );
}
