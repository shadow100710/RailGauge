<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TelemetryController extends Controller
{
    public function live(Request $request)
    {
        $section = $request->query('section');
        $device = $request->query('device');

        // MOCK DATA (replace with DB later or ESP32 input)
        return response()->json([
            'deviceId' => $device,
            'section' => $section,

            'gauge' => rand(10, 20) + (rand(0, 100) / 100),
            'crossLevel' => rand(0, 5) + (rand(0, 100) / 100),
            'twist' => rand(1, 6) + (rand(0, 100) / 100),
            'distance' => rand(100, 1000),

            'latitude' => 13.0827 + (rand(-100, 100) / 10000),
            'longitude' => 80.2707 + (rand(-100, 100) / 10000),

            'status' => 'online',

            'timestamp' => now()->toISOString()
        ]);
            }

          
}
