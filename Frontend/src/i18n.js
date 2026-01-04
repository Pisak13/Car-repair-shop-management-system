import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    pl: {
        translation: {
            appTitle: 'AutoSerwis',
            language: 'Język',


            dashboard: 'Panel',
            login: 'Zaloguj',
            register: 'Rejestracja',
            logout: 'Wyloguj',

            customerPanel: 'Panel klienta',
            mechanicPanel: 'Panel mechanika',
            adminPanel: 'Panel administratora',

            myVehicles: 'Moje pojazdy',
            allVehicles: 'Wszystkie pojazdy',
            addVehicle: 'Dodaj pojazd',
            myWorkOrders: 'Moje zlecenia',

            workOrders: 'Zlecenia',
            addWorkOrder: 'Utwórz zlecenie',
            updateWorkOrder:'Aktualizuj zlecenie',
            assignMechanic: 'Przydziel mechanika',
            users: 'Użytkownicy',
            addUser: 'Dodaj użytkownika',

            save: 'Zapisz',
            delete: 'Usuń',
            details: 'Szczegóły',
            deleted:'Usunięto',


            auth: {
                loginTitle: 'Logowanie',
                registerTitle: 'Rejestracja',
                email: 'Email',
                password: 'Hasło',
                firstName: 'Imię',
                lastName: 'Nazwisko',
                phone: 'Telefon',
                signIn: 'Zaloguj',
                signUp: 'Zarejestruj',
                goRegister: 'Nie masz konta? Zarejestruj się',
                goLogin: 'Masz konto? Zaloguj się',
                invalidLogin: 'Nieprawidłowy email lub hasło',
                registerError: 'Nie udało się zarejestrować (email zajęty lub błędne dane)'
            },


            common: {
                back: 'Wróć',
                save: 'Zapisz',
                delete: 'Usuń',
                actions: 'Akcje',
                confirmDelete: 'Na pewno usunąć?',
                loading: 'Ładowanie...',
                none: 'Brak',
                yes: 'Tak',
                no: 'Nie'
            },


            vehicles: {
                titleAll: 'Wszystkie pojazdy',
                titleMy: 'Moje pojazdy',
                addTitle: 'Dodaj pojazd',
                editTitle: 'Edytuj mój pojazd',
                edit:'Edytuj',
                ownerUserId: 'ID właściciela',
                brand: 'Marka',
                model: 'Model',
                year: 'Rok',
                mileage: 'Przebieg (km)',
                plateNumber: 'Nr rejestracyjny',
                vin: 'VIN',
                addBtn: 'Dodaj pojazd',
                requiredOwner: 'Podaj ID klienta',
                deleteBlocked: 'Nie można usunąć pojazdu – ma powiązane zlecenia'
            },


            workorders: {

                selectOrder: 'Zlecenie',
                selectPlaceholder: '-- wybierz --',
                statusLabel: 'Status',
                descriptionLabel: 'Opis',
                finalCostLabel: 'Koszt końcowy',
                saveSuccess: 'Zapisano zmiany',
                selectOrderError: 'Wybierz zlecenie',

                titleAll: 'Zlecenia',
                titleMy: 'Moje zlecenia',
                addTitle: 'Utwórz zlecenie',
                detailsTitle: 'Szczegóły zlecenia',
                updateTitle: 'Aktualizacja zlecenia',
                updateHint: 'Zlecenie edytujesz w szczegółach',
                status: 'Status',
                description: 'Opis',
                createdAt: 'Utworzono',
                estimatedCost: 'Koszt szacunkowy',
                finalCost: 'Koszt końcowy',
                customerId: 'ID klienta',
                vehicleId: 'ID pojazdu',
                deleteBlocked: 'Nie można usunąć – istnieją przydziały',
                statuses: {
                    1: 'Utworzono',
                    2: 'Oczekiwanie na akceptacje',
                    3: 'Zaakceptowane',
                    4: 'W toku',
                    5: 'Zakończone',
                    6: 'Anulowane'
                }
            },


            assignments: {
                addTitle: 'Przydziel mechanika',
                workOrder: 'Zlecenie',
                mechanic: 'Mechanik',
                plannedHours: 'Planowane godziny',
                actualHours: 'Rzeczywiste godziny',
                saveHours: 'Zapisz godziny',
                deleteAssignment: 'Usuń przydział',
                noAssignments: 'Brak przydziałów',
                pickError: 'Wybierz zlecenie i mechanika',
                pickOption: '-- wybierz --'
            },


            admin: {
                usersTitle: 'Użytkownicy',
                addUserTitle: 'Dodaj użytkownika',
                editUser:'Edytuj użytkownika',
                role: 'Rola',
                roles: {
                    customer: 'Klient',
                    mechanic: 'Mechanik',
                    admin: 'Admin'
                },
                email: 'Email',
                firstName: 'Imię',
                lastName: 'Nazwisko',
                phone: 'Telefon'
            }
        }
    },

    en: {
        translation: {
            appTitle: 'AutoService',
            language: 'Language',

            dashboard: 'Dashboard',
            login: 'Login',
            register: 'Register',
            logout: 'Logout',

            customerPanel: 'Customer panel',
            mechanicPanel: 'Mechanic panel',
            adminPanel: 'Admin panel',

            myVehicles: 'My vehicles',
            allVehicles: 'All vehicles',
            addVehicle: 'Add vehicle',
            myWorkOrders: 'My work orders',

            workOrders: 'Work orders',
            addWorkOrder: 'Create work order',
            updateWorkOrder:'Update work order',
            assignMechanic: 'Assign mechanic',
            users: 'Users',
            addUser: 'Add user',

            save: 'Save',
            delete: 'Delete',
            details: 'Details',
            deleted:'Usunięto',

            auth: {
                loginTitle: 'Login',
                registerTitle: 'Register',
                email: 'Email',
                password: 'Password',
                firstName: 'First name',
                lastName: 'Last name',
                phone: 'Phone',
                signIn: 'Sign in',
                signUp: 'Sign up',
                goRegister: "Don't have an account? Register",
                goLogin: 'Already have an account? Login',
                invalidLogin: 'Invalid email or password',
                registerError: 'Registration failed'
            },

            common: {
                back: 'Back',
                save: 'Save',
                delete: 'Delete',
                actions: 'Actions',
                confirmDelete: 'Are you sure?',
                loading: 'Loading...',
                none: 'None',
                yes: 'Yes',
                no: 'No'
            },

            vehicles: {
                titleAll: 'All vehicles',
                titleMy: 'My vehicles',
                addTitle: 'Add vehicle',
                editTitle: 'Edit my vehicle',
                edit:'Edit',
                ownerUserId: 'Owner ID',
                brand: 'Brand',
                model: 'Model',
                year: 'Year',
                mileage: 'Mileage',
                plateNumber: 'Plate number',
                vin: 'VIN',
                addBtn: 'Add vehicle',
                deleteBlocked: 'Cannot delete – related work orders exist'
            },

            workorders: {
                selectOrder: 'Work order',
                selectPlaceholder: '-- select --',
                statusLabel: 'Status',
                descriptionLabel: 'Description',
                finalCostLabel: 'Final cost',
                saveSuccess: 'Changes saved',
                selectOrderError: 'Select work order',

                titleAll: 'Work orders',
                titleMy: 'My work orders',
                addTitle: 'Create work order',
                detailsTitle: 'Work order details',
                updateTitle: 'Update work order',
                updateHint: 'Edit work order in details',
                status: 'Status',
                customerId: 'Customer ID',
                vehicleId: 'Vehicle ID',
                description: 'Description',
                createdAt: 'Created at',
                estimatedCost: 'Estimated cost',
                finalCost: 'Final cost',
                statuses: {
                    1: 'Draft',
                    2: 'Awaiting approval',
                    3: 'Approved',
                    4: 'In progress',
                    5: 'Completed',
                    6: 'Cancelled'
                }
            },

            assignments: {
                addTitle: 'Assign mechanic',
                workOrder: 'Work order',
                mechanic: 'Mechanic',
                plannedHours: 'Planned hours',
                actualHours: 'Actual hours',
                saveHours: 'Save hours',
                deleteAssignment: 'Delete assignment',
                noAssignments: 'No assignments',
                pickError: 'Select work order and mechanic',
                pickOption: '-- select --'
            },

            admin: {
                usersTitle: 'Users',
                addUserTitle: 'Add user',
                editUser:'Edit user',
                role: 'Role',
                roles: {
                    customer: 'Customer',
                    mechanic: 'Mechanic',
                    admin: 'Admin'
                },
                email: 'Email',
                firstName: 'First name',
                lastName: 'Last name',
                phone: 'Phone'
            }
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: localStorage.getItem('lang') || 'pl',
        fallbackLng: 'pl',
        interpolation: { escapeValue: false }
    });

export default i18n;
