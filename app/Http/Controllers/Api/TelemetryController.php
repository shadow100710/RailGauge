<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Telemetry;

class TelemetryController extends Controller
{
    // STORE TELEMETRY (YOU ALREADY USE THIS)
    public function store(Request $request)
    {
        $data = Telemetry::create($request->all());

        return response()->json([
            'message' => 'telemetry stored',
            'data' => $data
        ]);
    }

    // GET LATEST RECORD
public function latest(Request $request)
{
    $deviceId = $request->query('device_id');
    $section  = $request->query('section_id'); // NOTE: still named section_id in request, but DB column is "section"

    if (!$deviceId || !$section) {
        return response()->json([
            'message' => 'device_id and section_id required'
        ], 400);
    }

    $data = \App\Models\Telemetry::where('device_id', $deviceId)
        ->where('section', $section)
        ->orderBy('id', 'desc')
        ->first();

    return response()->json($data);
}
    // GET HISTORY (LAST 50 RECORDS)
   public function history(Request $request)
{
    $deviceId = $request->query('device_id');
    $section = $request->query('section_id');

    return Telemetry::where('device_id', $deviceId)
        ->where('section', $section)
        ->orderBy('id', 'desc')
        ->limit(50)
        ->get();
}
}