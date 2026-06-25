<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Telemetry extends Model
{
    protected $table = 'telemetry';

    protected $fillable = [
        'user_id',
        'device_id',
        'section',
        'distance',
        'gauge',
        'cross_level',
        'twist',
        'status',
        'latitude',
        'longitude',
        'recorded_at'
    ];
}
