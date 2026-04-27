<?php

namespace Database\Seeders;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        if (Product::query()->exists() || Order::query()->exists()) {
            return;
        }

        $testUser = User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        $users = User::factory(9)->create();
        $allUsers = $users->push($testUser);

        $products = Product::factory(100)->create();

        $orders = Order::factory(100)->create([
            'user_id' => fn () => $allUsers->random()->id,
        ]);

        $itemsPerOrder = 1000 / 100;
        foreach ($orders as $order) {
            $orderTotal = 0;

            for ($i = 0; $i < $itemsPerOrder; $i++) {
                $product = $products->random();
                $quantity = fake()->numberBetween(1, 5);
                $price = $product->price;
                $subtotal = $price * $quantity;
                $orderTotal += $subtotal;

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'quantity' => $quantity,
                    'price' => $price,
                    'subtotal' => $subtotal,
                ]);
            }

            $order->update(['total_amount' => $orderTotal]);
        }
    }
}
