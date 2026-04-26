<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cars', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('brand');
            $table->string('model');
            $table->year('year');
            $table->integer('km');
            $table->decimal('price', 12, 2);
            $table->text('description')->nullable();
            $table->string('color')->nullable();
            $table->string('city');
            $table->string('state', 2);
            $table->string('fuel')->default('gasoline'); // gasoline, ethanol, flex, electric, diesel
            $table->string('transmission')->default('manual'); // manual, automatic, cvt
            $table->json('photos')->nullable(); // array of file paths
            $table->enum('status', ['active', 'sold', 'paused'])->default('active');
            $table->string('phone')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cars');
    }
};
