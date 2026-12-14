<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => [
                'required',
                'string',
                'max:100',
            ],

            'email' => [
                'required',
                'email',
                'max:254',
            ],

            'subject' => [
                'required',
                Rule::in([
                    'Job Opportunity',
                    'Project Collaboration',
                    'Freelance Inquiry',
                    'General Inquiry',
                    'Other',
                ]),
            ],

            'message' => [
                'required',
                'string',
                'max:2000',
                'website.max' => 'Invalid form submission.',
            ],

            'website' => [
                'nullable',
                'string',
                'max:0',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Please enter your name.',
            'email.required' => 'Please enter your email address.',
            'email.email' => 'Please enter a valid email address.',
            'subject.required' => 'Please select a subject.',
            'subject.in' => 'Please select a valid subject.',
            'message.required' => 'Please enter your message.',
            'message.max' => 'Your message must not exceed 2000 characters.',
        ];
    }
}