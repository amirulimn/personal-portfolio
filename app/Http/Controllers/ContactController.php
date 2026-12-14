<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactRequest;
use App\Models\ContactMessage;
use App\Mail\ContactMessageMail;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Mail;
use Throwable;

class ContactController extends Controller
{
    public function store(
        StoreContactRequest $request
    ): JsonResponse
    {
        // Save message to database
        $contactMessage = ContactMessage::create(
            $request->safe()->only([
                'name',
                'email',
                'subject',
                'message',
            ])
        );

        // Send email notification
        try {

            Mail::to(config('mail.contact_recipient'))
                ->send(
                    new ContactMessageMail($contactMessage)
                );

        } catch (Throwable $exception) {

            report($exception);

        }

        return response()->json([
            'success' => true,
            'message' => 'Thank you for reaching out! Your message has been received.',
        ], 201);
    }
}