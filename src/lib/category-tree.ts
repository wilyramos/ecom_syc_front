import type { CategoryResponse } from "@/src/schemas/category.schema";

export type CategoryNode = {
    category: CategoryResponse;
    children: CategoryResponse[];
};

function getParentId(category: CategoryResponse): string | null {
    const parent = category.parent;
    if (!parent) return null;
    return typeof parent === "string" ? parent : parent._id;
}

/** Devuelve las categorías raíz, cada una con sus subcategorías. */
export function buildCategoryTree(categories: CategoryResponse[]): CategoryNode[] {
    const childrenByParent = new Map<string, CategoryResponse[]>();
    const roots: CategoryResponse[] = [];

    for (const category of categories) {
        const parentId = getParentId(category);
        if (!parentId) {
            roots.push(category);
        } else {
            childrenByParent.set(parentId, [
                ...(childrenByParent.get(parentId) ?? []),
                category,
            ]);
        }
    }

    return roots.map((category) => ({
        category,
        children: childrenByParent.get(category._id) ?? [],
    }));
}