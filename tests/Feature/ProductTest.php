<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class ProductTest extends TestCase
{
    use RefreshDatabase; 

    public function test_un_producto_puede_ser_creado(): void
    {
        $productData = [
            'name' => 'Laptop Gamer Pro',
            'description' => 'Una laptop muy potente para diseño y juegos.',
            'price' => 1500.50,
            'sku' => 'LAP-9999-PRO',
            'stock' => 15,
        ];

        $response = $this->post('/products', $productData);
        
        $response->assertRedirect('/products');
        
        $response->assertSessionHas('success');

        $this->assertDatabaseHas('products', [
            'sku' => 'LAP-9999-PRO',
            'name' => 'Laptop Gamer Pro',
        ]);
    }

    public function test_requiere_campos_obligatorios_para_crear_producto(): void
    {
        $response = $this->post('/products', []);

        $response->assertSessionHasErrors(['name', 'price', 'sku', 'stock']);
    }
}
