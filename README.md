# Bollkursen

Träningsplan med inloggning (skolmejl + lösenord). Bockarna sparas per konto i Supabase.

## Lokalt
    python3 -m http.server 8000     # http://localhost:8000
Med tom `config.js` körs appen utan inloggning (bockar bara på enheten).

## Supabase
1. Kör `supabase.sql` i SQL Editor.
2. Authentication → Sign In / Providers → Email → stäng av "Confirm email".
3. Lägg Project URL och publishable (anon) key i `config.js`.

## Hosting
GitHub Pages: Settings → Pages → Deploy from branch → main / (root).
