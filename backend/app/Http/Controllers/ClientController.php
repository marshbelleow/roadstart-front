<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Client;
use Illuminate\Support\Facades\Hash;

class ClientController extends Controller
{
    /**
     * Display all Client records.
     */
    public function index()
    {
        return response()->json(Client::all(), 200);
    }

    /**
     * Store a newly created Client (Sign Up).
     */
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'firstname' => 'required|string|max:255',
            'lastname'  => 'required|string|max:255',
            'email'     => 'required|email|max:255|unique:client,email',
            'password'  => [
                'required',
                'min:8',
                'regex:/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_])(?!.*\s).*$/',
            ],
        ], [
            'password.regex' => 'Password must contain at least one uppercase letter, one number, one special character, and no spaces.',
        ]);

        $validatedData['password'] = Hash::make($validatedData['password']);

        $client = Client::create($validatedData);

        return response()->json([
            'message' => 'Client registered successfully!',
            'client'  => $client
        ], 201);
    }

    /**
     * Display a specific Client record by email.
     */
    public function show(Request $request)
    {
        $client = Client::where('email', $request->email)->first();

        if (!$client) {
            return response()->json(['message' => 'Client not found'], 404);
        }

        return response()->json($client, 200);
    }

    /**
     * Update a client record (identified by email).
     */
    public function update(Request $request)
    {
        $client = Client::where('email', $request->email)->first();

        if (!$client) {
            return response()->json(['message' => 'Client not found'], 404);
        }

        $validatedData = $request->validate([
            'firstname' => 'required|string|max:255',
            'lastname'  => 'required|string|max:255',
            'email'     => 'required|email|max:255|unique:client,email,' . $client->id,
            'password'  => [
                'nullable',
                'min:8',
                'regex:/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_])(?!.*\s).*$/',
            ],
        ], [
            'password.regex' => 'Password must contain at least one uppercase letter, one number, one special character, and no spaces.',
        ]);

        if (!empty($validatedData['password'])) {
            $validatedData['password'] = Hash::make($validatedData['password']);
        }

        $client->update($validatedData);

        return response()->json([
            'message' => 'Client updated successfully!',
            'client'  => $client
        ], 200);
    }

    /**
     * Delete a client record (identified by email).
     */
    public function destroy(Request $request)
    {
        $client = Client::where('email', $request->email)->first();

        if (!$client) {
            return response()->json(['message' => 'Client not found'], 404);
        }

        $client->delete();

        return response()->json(['message' => 'Client deleted successfully'], 200);
    }

    /**
     * Client Login
     */
    public function login(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string'
        ]);

        $client = Client::where('email', $request->email)->first();

        if (!$client || !Hash::check($request->password, $client->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid email or password.'
            ], 401);
        }

        return response()->json([
            'success' => true,
            'message' => 'Login successful!',
            'client' => [
                'id'        => $client->id,
                'firstname' => $client->firstname,
                'lastname'  => $client->lastname,
                'email'     => $client->email,
            ]
        ], 200);
    }
}
