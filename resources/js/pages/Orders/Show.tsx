import { Head, Link, usePage, router } from '@inertiajs/react';
import { ArrowLeft, XCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Toaster } from 'sonner';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell, TableFooter } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

interface Product {
    id: number;
    name: string;
}

interface OrderItem {
    id: number;
    product_id: number;
    product: Product;
    quantity: number;
    price: string;
    subtotal: string;
}

interface User {
    id: number;
    name: string;
}

interface Order {
    id: number;
    user: User | null;
    total_amount: string;
    status: string;
    created_at: string;
    items: OrderItem[];
}

interface PageProps {
    order: Order;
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

export default function Show() {
    const { order, flash } = usePage<PageProps>().props;
    const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Orders',
            href: '/orders',
        },
        {
            title: `Order #${order.id}`,
            href: `/orders/${order.id}`,
        },
    ];

    useEffect(() => {
        if (flash?.message) {
            toast.success(flash.message);
        } else if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    function handleCancel() {
        router.patch(`/orders/${order.id}/cancel`, {}, {
            onSuccess: () => setIsCancelDialogOpen(false),
        });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Order #${order.id}`} />
            <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/orders">
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back
                            </Button>
                        </Link>
                        <h1 className="text-2xl font-bold">Order #{order.id}</h1>
                    </div>
                    {order.status === 'pending' && (
                        <Button variant="destructive" onClick={() => setIsCancelDialogOpen(true)}>
                            <XCircle className="mr-2 h-4 w-4" />
                            Cancel Order
                        </Button>
                    )}
                </div>

                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-md border p-4">
                        <p className="text-sm text-muted-foreground">Date</p>
                        <p className="font-medium">{new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="rounded-md border p-4">
                        <p className="text-sm text-muted-foreground">Status</p>
                        <div className="mt-1">
                            <StatusBadge status={order.status} />
                        </div>
                    </div>
                    <div className="rounded-md border p-4">
                        <p className="text-sm text-muted-foreground">Total</p>
                        <p className="font-medium">P{Number(order.total_amount).toFixed(2)}</p>
                    </div>
                </div>

                <h2 className="mb-3 text-lg font-semibold">Order Items</h2>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead>Quantity</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead className="text-right">Subtotal</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {order.items.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.product?.name ?? 'Deleted Product'}</TableCell>
                                    <TableCell>{item.quantity}</TableCell>
                                    <TableCell>P{Number(item.price).toFixed(2)}</TableCell>
                                    <TableCell className="text-right">P{Number(item.subtotal).toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                        <TableFooter>
                            <TableRow>
                                <TableCell colSpan={3} className="font-bold">Grand Total</TableCell>
                                <TableCell className="text-right font-bold">P{Number(order.total_amount).toFixed(2)}</TableCell>
                            </TableRow>
                        </TableFooter>
                    </Table>
                </div>

                <AlertDialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen}>
                    <AlertDialogContent size="sm">
                        <AlertDialogHeader>
                            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                                <XCircle />
                            </AlertDialogMedia>
                            <AlertDialogTitle>Cancel Order #{order.id}</AlertDialogTitle>
                            <AlertDialogDescription>
                                This will cancel the order and return stock to the products. This action cannot be undone.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel variant="outline">Keep Order</AlertDialogCancel>
                            <AlertDialogAction variant="destructive" onClick={handleCancel}>
                                Cancel Order
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
            <Toaster />
        </AppLayout>
    );
}
