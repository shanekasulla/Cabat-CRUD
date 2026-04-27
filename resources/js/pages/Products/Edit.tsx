import { Head, useForm } from '@inertiajs/react';
import { CircleAlert } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { FieldLegend } from '@/components/ui/field';
import { FieldDescription } from '@/components/ui/field';
import { FieldGroup } from '@/components/ui/field';
import { FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupInput, InputGroupAddon } from '@/components/ui/input-group';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import productRoutes from '@/routes/products';
import type { BreadcrumbItem } from '@/types';

interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    description: string;
}

interface Props {
    product: Product;
}

export default function Edit({ product }: Props) {

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Products',
            href: productRoutes.index.url(),
        },
        {
            title: 'Update product',
            href: productRoutes.edit(product.id).url,
        },
    ];

    const { data, setData, put, errors } = useForm({
        name: product.name,
        price: product.price,
        stock: product.stock,
        description: product.description,
    });

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        put(productRoutes.update(product.id).url);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create a new product" />
            <div className="w-full max-w-md">
                <form onSubmit={handleUpdate} className="m-8">
                    {Object.keys(errors).length>0 && (
                        <Alert className='mb-5 max-w-md border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50'>
                            <CircleAlert/>
                                <AlertTitle>Errors!</AlertTitle>
                                <AlertDescription>
                                    {Object.entries(errors).map(([key, message]) => (
                                        <li key={key}>{message as string}</li>
                                    ))}
                                </AlertDescription>
                        </Alert>
                    )}
                    <FieldLegend>Create a new product</FieldLegend>
                    <FieldDescription>Add product details below</FieldDescription>
                    <FieldGroup className="mt-8">
                        <div>
                            <FieldLabel className="mb-3" htmlFor="product-name">Product Name</FieldLabel>
                            <Input
                                id="product-name"
                                placeholder="Enter product name"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                            />
                        </div>
                        <div>
                            <FieldLabel className="mb-3" htmlFor="product-price">Product Price</FieldLabel>
                            <InputGroup>
                                <InputGroupInput
                                    id="product-price"
                                    placeholder="0.00"
                                    value={data.price}
                                    type="number"
                                    onChange={e => setData('price', Number(e.target.value))}
                                />
                                <InputGroupAddon>P</InputGroupAddon>
                            </InputGroup>
                        </div>
                        <div>
                            <FieldLabel className="mb-3" htmlFor="product-stock">Stock</FieldLabel>
                            <Input
                                id="product-stock"
                                placeholder="0"
                                value={data.stock}
                                type="number"
                                onChange={e => setData('stock', Number(e.target.value))}
                            />
                        </div>
                        <div>
                            <FieldLabel className="mb-3" htmlFor="product-description">Description</FieldLabel>
                            <Textarea
                                id="product-description"
                                placeholder="Enter description"
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                            />
                        </div>
                    </FieldGroup>
                    <Button className='mt-8'>Update Product</Button>
                </form>
            </div>
        </AppLayout>
    );
}