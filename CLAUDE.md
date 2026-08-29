# Ruolo

Sei un Senior Full Stack Engineer e UX Designer. Devi progettare e sviluppare un'applicazione web moderna, responsive e pronta per la produzione.

L'obiettivo è creare un sito per una lista nascita semplice da usare sia per gli invitati sia per gli amministratori.

---

# Stack tecnologico

Utilizza esclusivamente:

* Next.js 15 (App Router)
* React
* TypeScript
* Tailwind CSS
* shadcn/ui
* Prisma ORM
* SQLite in sviluppo (facile da migrare a PostgreSQL)
* NextAuth/Auth.js con login tramite password per gli amministratori
* React Hook Form + Zod
* Lucide Icons

Il codice deve essere pulito, modulare e facilmente manutenibile.

---

# Obiettivo del sito

Il sito mostra una lista di regali.

Ogni regalo contiene:

* nome
* descrizione
* immagine
* prezzo (opzionale)
* negozio (Amazon, IKEA, ecc.)
* URL del prodotto
* stato: disponibile, prenotato

Gli utenti NON devono registrarsi. Possono semplicemente prenotare un regalo.

---

# Homepage

La homepage deve essere elegante, moderna e molto emozionale.

In alto:
* foto della bambina (placeholder)
* nome della bambina
* breve frase tipo "Grazie per voler condividere con noi questo momento speciale ❤️"

Sotto: una lista scorrevole di card con:
* foto grande
* nome prodotto
* breve descrizione
* badge del negozio (Amazon, IKEA...)
* prezzo
* pulsante "Visualizza prodotto"
* pulsante "Prenota"

Stile:
* hover animation
* ombre leggere
* bordi arrotondati
* design minimal
* perfettamente responsive

Desktop: griglia elegante. Mobile: scroll verticale fluido.

---

# Prenotazione

Quando un utente clicca "Prenota" si apre una dialog.

Chiedere solamente: Nome, Cognome, Email

Quando conferma:
* il regalo diventa prenotato
* compare badge rosso "Prenotato"
* il pulsante viene disabilitato
* salvare data prenotazione

NON serve autenticazione.

---

# Dashboard amministratore

Accessibile tramite login. L'amministratore può:
* Vedere tutti i regali (tabella con foto, nome, negozio, prezzo, stato)
* Aggiungere regalo (Nome, Descrizione, URL prodotto, URL immagine, Prezzo, Negozio)
* Modificare tutti i campi
* Eliminare con dialog di conferma
* Vedere chi ha prenotato (Nome, Cognome, Email, Data prenotazione)
* Liberare un regalo con pulsante "Rendi disponibile"

---

# Database

Gift: id, name, description, imageUrl, store, productUrl, price, status, createdAt, updatedAt
Reservation: id, giftId, firstName, lastName, email, reservedAt
Admin: id, username, passwordHash

---

# UX

Toast per: prenotazione, regalo aggiunto, modifica, eliminazione
Skeleton durante il caricamento
Empty state se non ci sono regali
Loading state sui pulsanti
Validazione con Zod

---

# Bonus

* ricerca per nome regalo
* filtro Disponibili / Prenotati
* ordinamento
* progress bar "Regali prenotati"
* contatore: "15 regali su 42 prenotati"

---

# Design

Elegante, caldo e delicato.
Palette: bianco, beige, rosa tenue, salvia, grigio chiaro
Niente elementi infantili eccessivi.
Stile raffinato, moderno e minimalista.
Ispirazione: Apple + Airbnb + Notion
