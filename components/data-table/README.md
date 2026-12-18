# DataTable — módulo de tablas para el panel admin

Tabla reutilizable sobre **shadcn/ui** + **TanStack Table**. Una sola API para listados simples o paginados en servidor.

## Qué incluye

| Función | Cómo se activa |
|---|---|
| Búsqueda con debounce | `searchKey="nombre"` |
| Filtros por faceta (selección) | `filters={[{ columnId, title, options }]}` |
| Orden por columna (asc / desc / sin orden) | Automático en columnas con `header` de texto |
| Visibilidad de columnas | Activo por defecto (`enableColumnVisibility={false}` para desactivar) |
| Selección y acciones masivas | `enableRowSelection`, `getRowId`, `bulkActions(rows)` |
| Exportar CSV (`;`, BOM UTF‑8) y Excel (.xlsx) | `exportConfig={{ fileName, columns }}` |
| Importar CSV o Excel con validación por fila | `importConfig={{ templateName, columns, schema, onImport }}` |
| Paginación cliente o servidor | `mode="client"` (por defecto) o `mode="server"` |
| Estado en la URL (página, orden, filtros) | `useDataTableUrlState({ filterIds })` |
| Estados de carga y vacío | `loading`, `emptyTitle`, `emptyDescription` |

## Ejemplo

```tsx
import { DataTable, type ExportColumn } from "@/components/data-table";

const exportColumns: ExportColumn<Brand>[] = [
  { header: "Nombre", accessor: (b) => b.nombre },
  { header: "Activa", accessor: (b) => (b.isActive ? "Sí" : "No") },
];

<DataTable
  columns={columns}
  data={brands}
  getRowId={(b) => b._id}
  searchKey="nombre"
  filters={[{ columnId: "estado", title: "Estado", options: [
    { label: "Activas", value: "activo" }, { label: "Inactivas", value: "inactivo" },
  ] }]}
  enableRowSelection
  bulkActions={(rows) => <Button onClick={() => remove(rows)}>Eliminar {rows.length}</Button>}
  exportConfig={{ fileName: "marcas", columns: exportColumns }}
  importConfig={{ templateName: "marcas", columns: [{ key: "nombre", label: "Nombre" }], schema, onImport }}
/>
```

Las columnas se definen como `ColumnDef` de TanStack. Para ordenar por texto usa `header: "Título"`; para etiquetas en el menú de columnas usa `meta: { label: "Título", align: "right" }`.

## Modo servidor (paginación en la API)

```tsx
const state = useDataTableUrlState({ filterIds: ["estado", "nombre"] });
<DataTable
  mode="server"
  columns={columns}
  data={items}
  rowCount={total}
  pageCount={totalPages}
  loading={isLoading}
  {...state}
/>
```

Los parámetros de URL quedan como `?page=2&limit=25&sort=nombre.desc&f_estado=activo`.

## Importación: notas

- La importación recibe **texto**: los números y fechas de Excel llegan como cadenas. Usa `z.coerce.number()` en el esquema.
- `onImport` recibe solo las **filas válidas**. Si lanza un error, el diálogo lo muestra y no cierra.
- Las filas con error se muestran con su número de fila y el motivo.
- En `lines` la importación crea filas con la acción existente, una a una (no hay endpoint masivo en el backend).

## Archivos

- `data-table.tsx` — componente principal
- `use-table-url-state.ts` — sincronización con la URL
- `column-header.tsx` — cabecera ordenable
- `import-dialog.tsx` — importación en 4 pasos (archivo → vista previa → importar → resumen)
- `import.ts` — lectura de CSV/Excel, mapeo de columnas, plantilla
- `export.ts` — generación y descarga de CSV/Excel
- `types.ts` — tipos compartidos
