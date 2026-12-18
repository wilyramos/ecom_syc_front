import { getCategories } from "@/src/services/categorys";
import { getActiveCollections } from "@/src/services/collection-service";
import ClientCategoriasDesktop from "./ClientCategoriasDesktop";

export default async function ServerCategorias() {
    const [categories, collections] = await Promise.all([
        getCategories(),
        getActiveCollections(),
    ]);

    // Sin overflow-x-auto: recortaría el dropdown del NavigationMenu
    return (
        <div className="w-full min-w-0">
            <ClientCategoriasDesktop categories={categories} collections={collections} />
        </div>
    );
}