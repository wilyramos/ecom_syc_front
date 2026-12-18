'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Plus } from "lucide-react";


export default function AddOrderButton() {


    const router = useRouter();

    return (
        <Button
            variant="default"
            size="sm"
            onClick={() => router.push('/admin/orders/add')}
        >
            <Plus className="mr-2" />
            Añadir Pedido
        </Button>
    )
}
