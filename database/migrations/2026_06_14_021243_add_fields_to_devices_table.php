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
    Schema::table('devices', function (Blueprint $table) {

        $table->string('name');

        $table->string('status')->nullable();

        $table->integer('battery')->nullable();

        $table->integer('signal')->nullable();

        $table->timestamp('last_sync')->nullable();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
{
    Schema::table('devices', function (Blueprint $table) {

        $table->dropColumn([
            'name',
            'status',
            'battery',
            'signal',
            'last_sync'
        ]);
    });
}
};
