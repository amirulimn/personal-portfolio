<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactRequest;
use App\Models\ContactMessage;
use App\Mail\ContactMessageMail;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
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

            $recipient = config('mail.contact_recipient');

            Log::info('Contact email sending started', [
                'message_id' => $contactMessage->id,
                'recipient_configured' => !empty($recipient),
                'mailer' => config('mail.default'),
                'host' => config('mail.mailers.smtp.host'),
                'port' => config('mail.mailers.smtp.port'),
            ]);

            // Validate recipient configuration
            if (empty($recipient)) {
                throw new \RuntimeException(
                    'Contact email recipient is not configured.'
                );
            }

            // Send email
            Mail::to($recipient)->send(
                new ContactMessageMail($contactMessage)
            );

            Log::info('Contact email send completed', [
                'message_id' => $contactMessage->id,
            ]);

        } catch (Throwable $exception) {

            Log::error('Contact email failed', [
                'message_id' => $contactMessage->id,
                'error' => $exception->getMessage(),
            ]);

            report($exception);
        }

        return response()->json([
            'success' => true,
            'message' => 'Thank you for reaching out! Your message has been received.',
        ], 201);
    }
}