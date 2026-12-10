# marcinzogrodnik.pl - zasady dla Claude

Strona Marcina Zogrodnika (Next.js, Katowice / Śląsk, cała Polska zdalnie). Oferta: strony internetowe, aplikacje webowe, narzędzia dla firm, automatyzacje, integracje, MVP, rozwiązania AI.

## Historia zmian - OBOWIĄZKOWO
Każdą zmianę wprowadzoną przez Claude dopisz na górze `CHANGES.md` (pod linią `---`), w tym samym commicie co zmiana: data (Europe/Warsaw), źródło (sesja lokalna / zadanie w chmurze), co zrobiono i dlaczego. Format jest opisany na początku pliku.

## Blog
- Wpisy: `src/content/blog/*.md`, frontmatter: `title`, `description` (120-170 znaków), `date` ("YYYY-MM-DD"), `author: "Marcin Zogrodnik"`, `published`, `tags`.
- Slug wpisu nie może składać się z samych cyfr: `/blog/2`, `/blog/3` to strony paginacji (5 wpisów na stronę).
- `published: false` = wpis w kolejce. Zaplanowane zadanie w chmurze publikuje co 2 dni najstarszy wpis z kolejki i dopisuje nowe, gdy kolejka się kończy. Daty w kolejce: co 2 dni.
- Linki wewnętrzne `[tekst](/blog/<slug>)` tylko do wpisów, które istnieją i mają datę wcześniejszą niż wpis linkujący (żeby nie było 404 przed publikacją).
- Styl: na „Ty”, krótkie akapity, nagłówki `##`, listy, polskie cudzysłowy „”, myślnik jako " - ". Bez wymyślonych statystyk, cen, nazw firm i klientów. Na końcu link do [tworzenie stron internetowych](/strony-internetowe) i zachęta do czatu.
- Mix tematów: co 3. wpis lokalny (tag „Śląsk”, konkretne miasto Śląska, każdy z innym tematem - nie kopia z podmienioną nazwą miasta); pozostałe na zmianę: AI/automatyzacje (tag „AI” lub „Automatyzacje”, aktualne trendy) oraz poradniki ogólne / branżowe.
