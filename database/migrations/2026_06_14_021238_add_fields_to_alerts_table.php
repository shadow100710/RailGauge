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
    Schema::table('alerts', function (Blueprint $table) {

        $table->foreignId('telemetry_id')
              ->nullable()
              ->constrained('telemetry')
              ->nullOnDelete();

        $table->string('severity')->nullable();

        $table->text('message')->nullable();

        $table->string('location')->nullable();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
{
    Schema::table('alerts', function (Blueprint $table) {

        $table->dropForeign(['telemetry_id']);

        $table->dropColumn([
            'telemetry_id',
            'severity',
            'message',
            'location'
        ]);
    });
}
};
