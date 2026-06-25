<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
        public function up(): void
    {
        Schema::table('telemetry', function (Blueprint $table) {
            $table->string('section')->nullable();

            $table->decimal('distance', 10, 2)->nullable();

            $table->decimal('gauge', 10, 2)->nullable();

            $table->decimal('cross_level', 10, 2)->nullable();

            $table->decimal('twist', 10, 2)->nullable();

            $table->string('status')->nullable();

            $table->decimal('latitude', 10, 7)->nullable();

            $table->decimal('longitude', 10, 7)->nullable();

            $table->timestamp('recorded_at')->nullable();
        });
    }
    /**
     * Reverse the migrations.
     */
    public function down(): void
{
    Schema::table('telemetry', function (Blueprint $table) {
        $table->dropColumn([
            'section',
            'distance',
            'gauge',
            'cross_level',
            'twist',
            'status',
            'latitude',
            'longitude',
            'recorded_at'
        ]);
    });
}
};
