import { Head, useForm, router } from '@inertiajs/react';
import { CircleAlert, PlusCircle, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { FieldLegend, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Orders',
        href: '/orders',
    },
    {
        title: 'Create Order',
        href: '/orders/create',
    },
];

interface Product {
    id: number;
    name: string;
    price: string;
    stock: number;
}

interface OrderItemData {
    product_id: string;
    quantity: number;
}

interface Props {
    products: Product[];
}

export default function Create({ products }: Props) {
    const [items, setItems] = useState<OrderItemData[]>([{ product_id: '', quantity: 1 }]);
    const { processing, errors } = useForm({});

    function getProduct(productId: string): Product | undefined {
        return products.find((p) => p.id.toString() === productId);
    }

    function getSubtotal(item: OrderItemData): number {
        const product = getProduct(item.product_id);
        if (!product) return 0;
        return Number(product.price) * item.quantity;
    }

    function getGrandTotal(): number {
        return items.reduce((sum, item) => sum + getSubtotal(item), 0);
    }

    function addItem() {
        setItems([...items, { product_id: '', quantity: 1 }]);
    }

    function removeItem(index: number) {
        if (items.length <= 1) return;
        setItems(items.filter((_, i) => i !== index));
    }

    function updateItem(index: number, field: keyof OrderItemData, value: string | number) {
        const updated = [...items];
        if (field === 'quantity') {
            updated[index] = { ...updated[index], quantity: Number(value) };
        } else {
            updated[index] = { ...updated[index], [field]: value };
        }
        setItems(updated);
    }

    function getStockError(item: OrderItemData): string | null {
        const product = getProduct(item.product_id);
        if (!product) return null;
        if (item.quantity > product.stock) {
            return `Only ${product.stock} available`;
        }
        return null;
    }

    function hasAnyStockError(): boolean {
        return items.some((item) => {
            if (!item.product_id) return false;
            return getStockError(item) !== null;
        });
    }

    function hasEmptyItems(): boolean {
        return items.some((item) => !item.product_id || item.quantity < 1);
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (hasAnyStockError() || hasEmptyItems()) return;

        router.post('/orders', {
            items: items.map((item) => ({
                product_id: Number(item.product_id),
                quantity: item.quantity,
            })),
        });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Order" />
            <div className="w-full max-w-2xl">
                <form onSubmit={handleSubmit} className="m-8">
                    {errors.items && (
                        <Alert className="mb-5 max-w-2xl border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50">
                            <CircleAlert />
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{errors.items}</AlertDescription>
                        </Alert>
                    )}
                    <FieldLegend>Create a new order</FieldLegend>
                    <FieldDescription>Add products to this order</FieldDescription>

                    <div className="mt-8 space-y-4">
                        {items.map((item, index) => {
                            const product = getProduct(item.product_id);
                            const stockError = getStockError(item);

                            return (
                                <div key={index} className="rounded-md border p-4">
                                    <div className="mb-2 flex items-center justify-between">
                                        <span className="text-sm font-medium">Item {index + 1}</span>
                                        {items.length > 1 && (
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="destructive"
                                                onClick={() => removeItem(index)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        )}
                                    </div>
                                    <FieldGroup>
                                        <div>
                                            <FieldLabel className="mb-2">Product</FieldLabel>
                                            <Select
                                                value={item.product_id}
                                                onValueChange={(value) => updateItem(index, 'product_id', value)}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a product" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {products.map((p) => (
                                                        <SelectItem key={p.id} value={p.id.toString()}>
                                                            {p.name} - P{Number(p.price).toFixed(2)} (Stock: {p.stock})
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div>
                                            <FieldLabel className="mb-2">Quantity</FieldLabel>
                                            <Input
                                                type="number"
                                                min={1}
                                                max={product?.stock ?? 999}
                                                value={item.quantity}
                                                onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                                            />
                                            {stockError && (
                                                <p className="mt-1 text-sm text-red-600">{stockError}</p>
                                            )}
                                        </div>
                                        {product && (
                                            <div className="text-sm text-muted-foreground">
                                                Subtotal: <span className="font-medium text-foreground">P{getSubtotal(item).toFixed(2)}</span>
                                            </div>
                                        )}
                                    </FieldGroup>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-4">
                        <Button type="button" variant="outline" onClick={addItem}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Item
                        </Button>
                    </div>

                    <div className="mt-6 rounded-md border p-4">
                        <div className="flex items-center justify-between text-lg font-bold">
                            <span>Grand Total:</span>
                            <span>P{getGrandTotal().toFixed(2)}</span>
                        </div>
                    </div>

                    <Button
                        className="mt-6"
                        disabled={processing || hasAnyStockError() || hasEmptyItems()}
                    >
                        Place Order
                    </Button>
                </form>
            </div>
        </AppLayout>
    );
}
