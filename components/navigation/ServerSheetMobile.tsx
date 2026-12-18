import { getCategories } from "@/src/services/categorys";
import { getActiveCollections } from "@/src/services/collection-service";
import ButtonShowSheetMobile from "./ButtonShowSheetMobile";

export default async function ServerSheetMobile() {
    const [categories, collections] = await Promise.all([
        getCategories(),
        getActiveCollections(),
    ]);
    return <ButtonShowSheetMobile categories={categories} collections={collections} />;
}