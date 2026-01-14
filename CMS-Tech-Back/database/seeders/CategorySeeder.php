<?php

namespace Database\Seeders;

use Illuminate\Support\Facades\DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        $datos = [
            array(
                'name' => 'Computadoras',
                'created_at' => now(),
                'updated_at' => now()
            ),
            array(
                'name' => 'Telefonía',
                'created_at' => now(),
                'updated_at' => now()
            ),
            array(
                'name' => 'Accesorios',
                'created_at' => now(),
                'updated_at' => now()
            ),
            array(
                'name' => 'Electrodomésticos',
                'created_at' => now(),
                'updated_at' => now()
            )
        ];

        DB::table('categories')->insert($datos);
    }
}
