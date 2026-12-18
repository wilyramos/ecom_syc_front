import { getOrders } from "@/src/services/orders";
import OrdersTable from "@/components/admin/orders/OrdersTable";
import DataPagination from "@/components/ui/data-pagination";
import AddOrderButton from "@/components/admin/orders/AddOrderButton";
import OrdersTableFilters from "@/components/admin/orders/OrdersTableFilters";
import AdminPageWrapper from "@/components/admin/AdminPageWrapper";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

type PageOrdersProps = {
    searchParams: Promise<{
        page?: string;
        limit?: string;
        pedido?: string;
        fecha?: string;
        fechaFin?: string;
        estadoPago?: string;
        estadoEnvio?: string;
        montoMin?: string;
        montoMax?: string;
    }>;
};

export default async function pageOrders({ searchParams }: PageOrdersProps) {
    const params = await searchParams;

    const page = Number(params.page) || 1;
    const limit = Number(params.limit) || 25;

    const data = await getOrders({
        page,
        limit,
        pedido: params.pedido,
        fecha: params.fecha,
        fechaFin: params.fechaFin,
        estadoPago: params.estadoPago,
        estadoEnvio: params.estadoEnvio,
        montoMin: params.montoMin,
        montoMax: params.montoMax,
    });

    const orders = data?.orders;
    const totalOrders = data?.totalOrders || 0;
    const totalPages = Math.ceil(totalOrders / limit);

    return (
        <AdminPageWrapper title="Pedidos" showBackButton={false} actions={<AddOrderButton />}>
            <div className="flex flex-col gap-4">
                <OrdersTableFilters />

                {!orders ? (
                    <Empty>
                        <EmptyHeader>
                            <EmptyTitle>No hay pedidos disponibles</EmptyTitle>
                        </EmptyHeader>
                    </Empty>
                ) : orders.length === 0 ? (
                    <Empty>
                        <EmptyHeader>
                            <EmptyTitle>Sin resultados</EmptyTitle>
                            <EmptyDescription>No se encontraron pedidos con los filtros aplicados.</EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                ) : (
                    <>
                        <OrdersTable orders={orders} />
                        <DataPagination currentPage={page} totalPages={totalPages} limit={limit} pathname="/admin/orders" />
                    </>
                )}
            </div>
        </AdminPageWrapper>
    );
}
