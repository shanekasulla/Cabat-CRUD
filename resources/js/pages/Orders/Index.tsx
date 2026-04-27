import { Head, Link, usePage } from '@inertiajs/react';
import { PlusCircle, Eye } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { Toaster } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Orders',
        href: '/orders',
    },
];

interface User {
    id: number;
    name: string;
}

interface Order {
    id: number;
    user_id: number | null;
    user: User | null;
    total_amount: string;
    status: string;
    created_at: string;
}

interface PageProps {
    orders: Order[];
    flash?: { message?: string; error?: string };
}

function StatusBadge({ status }: { status: string }) {
    switch (status) {
        case 'completed':
            return <Badge className="bg-green-600 text-white">Completed</Badge>;
        case 'pending':
            return <Badge className="bg-yellow-500 text-white">Pending</Badge>;
        case 'cancelled':
            return <Badge className="bg-red-600 text-white">Cancelled</Badge>;
        default:
            return <Badge variant="outline">{status}</Badge>;
    }
}

export default function Index() {
    const { orders, flash } = usePage<PageProps>().props;

    useEffect(() => {
        if (flash?.message) {
            toast.success(flash.message);
        } else if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    if (orders.length === 0) {
        return (
            <AppLayout breadcrumbs={breadcrumbs}>
                <Head title="Orders" />
                <div className="p-6 text-center">
                    <p className="mb-4 text-muted-foreground">No orders found</p>
                    <Link href="/orders/create">
                        <Button>Create Order</Button>
                    </Link>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Orders" />
            <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Orders</h1>
                    <Link href="/orders/create">
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Create Order
                        </Button>
                    </Link>
                </div>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Order ID</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Total Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell className="font-medium">#{order.id}</TableCell>
                                    <TableCell>{order.user?.name ?? 'N/A'}</TableCell>
                                    <TableCell>P{Number(order.total_amount).toFixed(2)}</TableCell>
                                    <TableCell>
                                        <StatusBadge status={order.status} />
                                    </TableCell>
                                    <TableCell>
                                        {new Date(order.created_at).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Link href={`/orders/${order.id}`}>
                                            <Button size="sm" variant="outline">
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
            <Toaster />
        </AppLayout>
    );
}
