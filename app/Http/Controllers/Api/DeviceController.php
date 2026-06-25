<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Device;

class DeviceController extends Controller
{
    // GET ALL DEVICES
    public function index()
    {
        return Device::all();
    }

    // CREATE DEVICE (ADMIN ONLY)
    public function store(Request $request)
    {
        $device = Device::create([
            'name' => $request->name,
            'section' => $request->section,
            'status' => 'offline',
            'assigned_user_id' => $request->assigned_user_id
        ]);

        return response()->json($device);
    }

    // ASSIGN DEVICE TO USER
    public function assign(Request $request, $id)
    {
        $device = Device::findOrFail($id);

        $device->assigned_user_id = $request->assigned_user_id;
        $device->save();

        return response()->json([
            'message' => 'Device assigned successfully',
            'device' => $device
        ]);
    }
}