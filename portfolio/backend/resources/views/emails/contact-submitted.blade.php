<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Neue Kontaktanfrage</title>
    <style>
      body { font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; color: #550D0E; }
      .wrap { max-width: 680px; margin: 0 auto; padding: 24px; }
      .card { border: 1px solid #e8d5c4; background: #FFF7EC; padding: 18px; border-radius: 12px; }
      h1 { margin: 0 0 12px; font-size: 20px; }
      p { margin: 8px 0; white-space: pre-wrap; }
      .muted { color: #8a5a5b; font-size: 14px; }
      .label { font-weight: 600; }
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="card">
        <h1>Neue Kontaktanfrage</h1>
        <p class="muted">Gesendet über deine Portfolio-Seite</p>

        <p><span class="label">Name:</span> {{ $contact->name }}</p>
        <p><span class="label">E-Mail:</span> {{ $contact->email }}</p>
        @if (!empty($contact->subject))
          <p><span class="label">Thema:</span> {{ $contact->subject }}</p>
        @endif

        <p><span class="label">Nachricht:</span> {{ $contact->message }}</p>

        <p class="muted" style="margin-top: 16px;">Antwort direkt an {{ $contact->email }}</p>
      </div>
    </div>
  </body>
</html>

