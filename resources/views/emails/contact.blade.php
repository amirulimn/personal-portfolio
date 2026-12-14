<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Portfolio Inquiry</title>
</head>

<body style="
    margin: 0;
    padding: 30px 15px;
    background-color: #f4f4f5;
    font-family: Arial, sans-serif;
    color: #18181b;
">

    <div style="
        max-width: 600px;
        margin: auto;
        background-color: #ffffff;
        border-radius: 16px;
        overflow: hidden;
    ">

        <!-- Header -->
        <div style="
            background-color: #09090b;
            padding: 30px;
            color: white;
        ">

            <h1 style="margin: 0; font-size: 32px;">
                Meol<span style="color: #818cf8;">.</span>
            </h1>

            <p style="color: #a1a1aa; margin-bottom: 0;">
                Personal Portfolio
            </p>

        </div>

        <!-- Content -->
        <div style="padding: 30px;">

            <h2 style="margin-top: 0;">
                New Portfolio Inquiry
            </h2>

            <p style="color: #71717a; line-height: 1.6;">
                You have received a new message through
                your personal portfolio website.
            </p>

            <hr style="
                border: 0;
                border-top: 1px solid #e4e4e7;
                margin: 25px 0;
            ">

            <p style="color: #71717a; font-size: 12px;">
                SENDER NAME
            </p>

            <p>
                <strong>{{ $contactMessage->name }}</strong>
            </p>

            <p style="color: #71717a; font-size: 12px;">
                EMAIL ADDRESS
            </p>

            <p>
                {{ $contactMessage->email }}
            </p>

            <p style="color: #71717a; font-size: 12px;">
                SUBJECT
            </p>

            <p style="color: #6366f1;">
                <strong>{{ $contactMessage->subject }}</strong>
            </p>

            <p style="color: #71717a; font-size: 12px;">
                MESSAGE
            </p>

            <div style="
                background-color: #f4f4f5;
                padding: 20px;
                border-radius: 10px;
                line-height: 1.7;
                white-space: pre-wrap;
                overflow-wrap: anywhere;
            ">{{ $contactMessage->message }}</div>

            <p style="font-size: 12px; color: #71717a;">
                Received:
                {{ $contactMessage->created_at
                    ->timezone('Asia/Kuala_Lumpur')
                    ->format('d M Y, h:i A') }}
            </p>

            <a href="mailto:{{ $contactMessage->email }}"
               style="
                    display: inline-block;
                    margin-top: 15px;
                    padding: 14px 24px;
                    background-color: #6366f1;
                    color: #ffffff;
                    text-decoration: none;
                    border-radius: 8px;
                    font-weight: bold;
               ">
                Reply to Sender
            </a>

        </div>

        <!-- Footer -->
        <div style="
            background-color: #fafafa;
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #71717a;
        ">
            Meol. — Amirul Iman Personal Portfolio
            <br>
            Automated contact form notification.
        </div>

    </div>

</body>

</html>