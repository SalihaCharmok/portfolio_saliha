<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    /**
     * Login User und gebe API Token zurück
     */
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        // Versuche Login
        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json(['message' => 'Ungültige Anmeldedaten'], 401);
        }

        $user = Auth::user();
        $token = $user->createToken('portfolio-token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token
        ]);
    }

    /**
     * Logout User und lösche alle Tokens
     */
    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();

        return response()->json([
            'message' => 'Erfolgreich ausgeloggt'
        ]);
    }

    /**
     * Aktueller angemeldeter User
     */
    public function user(Request $request)
    {
        return response()->json($request->user());
    }
}