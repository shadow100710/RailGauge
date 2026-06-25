<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request)
{
    


    $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);

    $user = \App\Models\User::where(
        'email',
        $request->email
    )->first();

    if (!$user) {
        return response()->json([
            'message' => 'User not found'
        ], 401);
    }

    if (!\Illuminate\Support\Facades\Hash::check(
        $request->password,
        $user->password
    )) {
        return response()->json([
            'message' => 'Wrong password'
        ], 401);
    }

    $token = $user
        ->createToken('railgauge-token')
        ->plainTextToken;

    return response()->json([
        'token' => $token,
        'user' => $user
    ]);
}

    public function profile(Request $request)
    {
        return response()->json($request->user());
    }

    public function logout(Request $request)
{
    if (!$request->user()) {
        return response()->json([
            'message' => 'Unauthenticated'
        ], 401);
    }

    $request->user()
        ->currentAccessToken()
        ->delete();

    return response()->json([
        'message' => 'Logged out successfully'
    ]);
}
}