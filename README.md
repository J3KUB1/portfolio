# Kuba Portfolio

Publiczne portfolio hostowane przez GitHub Pages.

## Uruchomienie lokalne
Uruchom w katalogu repozytorium:
```powershell
py -m http.server 8000
```
Otwórz http://localhost:8000

## Publikacja
1. Repozytorium musi być publiczne.
2. GitHub → Settings → Pages.
3. Build and deployment → Deploy from a branch.
4. Branch: main, folder: /(root), Save.
5. Strona: https://j3kub1.github.io/portfolio/

## Funkcje
- Responsywna strona główna.
- Osobny widok szczegółów projektu przez adresy ?project=collectr, ?project=devforge, ?project=energyroom-3d i ?project=netlab.
- Przełącznik PL / EN.
- Publiczne repozytoria z GitHub API (konto J3KUB1).
- Animowane tło Canvas z uwzględnieniem prefers-reduced-motion.
- Panel admin.html do lokalnego przygotowania treści oraz eksportu/importu JSON.
- Podstawowe metadane SEO i Open Graph.

## Ważne ograniczenia
GitHub Pages jest hostingiem statycznym. Panel admin.html zapisuje robocze dane tylko w localStorage danej przeglądarki. Nie publikuje zmian na GitHubie i nie jest systemem logowania. Nie umieszczaj tokenów ani haseł w kodzie strony. Aby opublikować zmiany, wykonaj commit i push do repozytorium.

Przed publiczną prezentacją uzupełnij adres e-mail, zweryfikuj opisy/statusy projektów i zastąp koncepcyjne podglądy prawdziwymi zrzutami ekranu.
