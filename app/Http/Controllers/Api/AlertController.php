<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Alert;

class AlertController extends Controller
{
    /**
     * Return all alerts
     */
    public function index()
    {
        return response()->json(
            Alert::latest()->get()
        );
    }

    /**
     * Check incoming telemetry values
     */
    public function check(Request $request)
    {
        $alerts = [];

        $gauge = $request->input('gauge');
        $crossLevel = $request->input('cross_level');
        $twist = $request->input('twist');

        // Gauge threshold
        if ($gauge !== null && ($gauge < 1670 || $gauge > 1682)) {
            $alerts[] = [
                'severity' => 'warning',
                'message' => 'Gauge exceeds threshold'
            ];
        }

        // Cross level threshold
        if ($crossLevel !== null && abs($crossLevel) > 10) {
            $alerts[] = [
                'severity' => 'warning',
                'message' => 'Cross level exceeds threshold'
            ];
        }

        // Twist threshold
        if ($twist !== null && abs($twist) > 5) {
            $alerts[] = [
                'severity' => 'critical',
                'message' => 'Twist exceeds threshold'
            ];
        }

        return response()->json([
            'alerts' => $alerts
        ]);
    }
}