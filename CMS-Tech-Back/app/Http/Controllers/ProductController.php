<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProductRequest;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $products = ProductResource::collection(Product::with('category')->get());
        return [
            'data' => $products,
            'message' => 'Lista de productos obtenida exitosamente.',
        ];
    }

    public function publicIndex()
    {
        $products = ProductResource::collection(Product::where('available', 1)->with('category')->get());
        return [
            'data' => $products,
            'message' => 'Lista de productos obtenida exitosamente.'
        ];
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreProductRequest $request)
    {

        $data = $request->validated();
        $data['image'] = $request->file('image')->store('products', 'public');

        $product = Product::create($data);

        return [
            'data' => new ProductResource($product),
            'message' => 'Producto creado exitosamente.'
        ];
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        $product->available = !$product->available;
        $product->save();
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        //
        Storage::disk('public')->delete($product->image);
        $product->delete();

        return [
            'message' => 'Producto eliminado exitosamente.'
        ];
    }
}
