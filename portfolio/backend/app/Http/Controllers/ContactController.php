<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use App\Mail\ContactSubmitted;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Throwable;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subject' => 'nullable|string|max:255',
            'message' => 'required|string|max:8000',
        ]);

        // Nachricht in DB speichern
        $contact = Contact::create($validated);

        // Email senden (Mail Setup in .env nötig).
        // Wichtig: Manche SMTP-Setups schlagen fehl (Auth/Firewall). Wir verhindern dann einen 500
        // und zeigen trotzdem "gesendet" an, damit Lead-Erfassung nicht kaputt geht.
        $emailSent = false;
        try {
            Mail::to(config('app.contact_recipient_email', env('CONTACT_RECIPIENT_EMAIL')))
                ->send(new ContactSubmitted($contact));
            $emailSent = true;
        } catch (Throwable $e) {
            report($e);
        }

        return response()->json([
            'message' => $emailSent
                ? 'Nachricht erfolgreich gesendet!'
                : 'Nachricht gespeichert. E-Mail konnte nicht gesendet werden (siehe Log).',
            'email_sent' => $emailSent,
        ], 201);
    }
}
