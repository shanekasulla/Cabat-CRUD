<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use App\Http\Controllers\CabatProductController;
use App\Http\Controllers\OrderController;
use Inertia\Inertia;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');


Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    Route::get('/products', [CabatProductController::class, 'index'])->name('products.index');
    Route::get('/products/create', [CabatProductController::class, 'create'])->name('products.create');
    Route::post('/products', [CabatProductController::class, 'store'])->name('products.store');
    Route::get('/products/{product}/edit', [CabatProductController::class, 'edit'])->name('products.edit');
    Route::put('/products/{product}', [CabatProductController::class, 'update'])->name('products.update');
    Route::delete('/products/{product}', [CabatProductController::class, 'destroy'])->name('products.destroy');

    Route::get('/orders', [OrderController::class, 'index'])->name('orders.index');
    Route::get('/orders/create', [OrderController::class, 'create'])->name('orders.create');
    Route::post('/orders', [OrderController::class, 'store'])->name('orders.store');
    Route::get('/orders/{order}', [OrderController::class, 'show'])->name('orders.show');
    Route::patch('/orders/{order}/cancel', [OrderController::class, 'cancel'])->name('orders.cancel');
});

require __DIR__.'/settings.php';
