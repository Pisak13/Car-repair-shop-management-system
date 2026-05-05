# 🚗 AutoSerwis - System Zarządzania Warsztatem

Kompleksowy system webowy do obsługi warsztatu samochodowego, zbudowany w oparciu o architekturę klient-serwer (React + Node.js). Aplikacja pozwala na zarządzanie flotą pojazdów, zleceniami napraw oraz pracownikami.

## 📋 1. Wykaz funkcjonalności i Kontrola dostępu

System posiada precyzyjnie zdefiniowane poziomy dostępu dla czterech typów użytkowników (Gość, Klient, Mechanik, Administrator).

### 🔐 Autoryzacja i Ogólne
*   **Rejestracja klienta**: Dostępna dla gościa
*   **Logowanie użytkownika**: Dostępne dla gościa
*   **Wylogowanie użytkownika**: Klient, Mechanik, Admin
*   **Zmiana języka interfejsu (PL / EN)**: Dostępna dla wszystkich

### 👤 Panel Klienta
*   **Wyświetlanie listy własnych pojazdów**: Klient
*   **Dodawanie nowego pojazdu**: Klient, Mechanik, Admin
*   **Edycja danych własnego pojazdu**: Klient
*   **Usuwanie pojazdu**: Klient, Mechanik, Admin
*   **Wyświetlanie listy własnych zleceń napraw**: Klient

### 🛠️ Panel Mechanika i Admina
*   **Wyświetlanie wszystkich pojazdów w systemie**: Mechanik, Admin
*   **Dodawanie pojazdu dla klienta**: Mechanik, Admin
*   **Wyświetlanie listy wszystkich zleceń**: Mechanik, Admin
*   **Tworzenie nowego zlecenia naprawy**: Mechanik, Admin
*   **Wyświetlanie szczegółów zlecenia**: Mechanik, Admin
*   **Aktualizacja statusu i kosztów zlecenia**: Mechanik, Admin
*   **Przydzielanie mechanika do zlecenia**: Mechanik, Admin
*   **Aktualizacja przepracowanych godzin w przydziale**: Mechanik, Admin

### 👑 Panel Administratora
*   **Wyświetlanie listy wszystkich użytkowników**: Admin
*   **Dodawanie nowych użytkowników**: Admin
*   **Edycja danych użytkownika**: Admin
*   **Usuwanie użytkowników**: Admin

## 🚀 2. Uruchomienie systemu

Aby poprawnie uruchomić projekt, wykonaj poniższe kroki:

1.  **Baza danych**: Utwórz bazę danych MySQL, importując plik `Baza_Danych_I_Dane.sql`.
2.  **Konfiguracja**: Skonfiguruj połączenie z bazą (host, użytkownik, hasło) w pliku `Backend/config/database.js`.
3.  **Automatyczne uruchomienie**: Uruchom plik `run.bat` znajdujący się w głównym katalogu projektu[cite: 1]. Skrypt ten:
    *   Pobierze zależności (`npm install`) dla backendu i frontendu.
    *   Uruchomi serwer Node.js (Backend: `http://localhost:3000`).
    *   Uruchomi serwer deweloperski React (Frontend: `http://localhost:5173`).

## 🔑 3. Przykładowe dane logowania

W bazie danych przygotowano konta testowe dla każdego poziomu uprawnień:

### 👑 Administrator
*   **Email**: `admin@autoservice.pl`
*   **Hasło**: `admin`

### 🛠️ Mechanicy
*   **Mechanik 1**: `mechanik@autoservice.pl` | **Hasło**: `mechanik`
*   **Mechanik 2**: `mechanik2@autoservice.pl` | **Hasło**: `mechanik2`

### 👤 Klienci
*   **Klient 1**: `klient1@mail.pl` | **Hasło**: `klient`
*   **Klient 2**: `klient2@mail.pl` | **Hasło**: `klient`

---
*Projekt zrealizowany w ramach technologii React, Vite oraz Node.js.*
