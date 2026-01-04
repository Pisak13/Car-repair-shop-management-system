DROP TABLE WorkOrderAssigment;
DROP TABLE WorkOrder;
DROP TABLE Vehicle;
DROP TABLE User;
DROP TABLE Status;
DROP TABLE Role;



CREATE TABLE Role (
    id int  NOT NULL,
    Role varchar(20)  NOT NULL,
    CONSTRAINT Role_pk PRIMARY KEY (id)
);


CREATE TABLE Status (
    Id int  NOT NULL,
    Status varchar(20)  NOT NULL,
    CONSTRAINT Status_pk PRIMARY KEY (Id)
);


CREATE TABLE User (
    Id int  NOT NULL AUTO_INCREMENT,
    Role_id int  NOT NULL,
    Email varchar(100)  NOT NULL,
    Password varchar(100)  NOT NULL,
    FirstName varchar(100)  NOT NULL,
    LastName varchar(100)  NOT NULL,
    Phone varchar(30)  NULL,
    CONSTRAINT User_pk PRIMARY KEY (Id)
);


CREATE TABLE Vehicle (
    Id int  NOT NULL AUTO_INCREMENT,
    OwnerUserId int  NOT NULL,
    Brand varchar(20)  NOT NULL,
    Model varchar(20)  NOT NULL,
    Year int  NOT NULL,
    Mileage int  NOT NULL,
    PlateNumber varchar(20)  NOT NULL,
    VIN varchar(50)  NOT NULL,
    CONSTRAINT User PRIMARY KEY (Id)
);


CREATE TABLE WorkOrder (
    Id int  NOT NULL AUTO_INCREMENT,
    CustomerUser_Id int  NOT NULL,
    Vehicle_Id int  NOT NULL,
    Status_Id int  NOT NULL,
    CreatedAt datetime  NOT NULL,
    Description text  NULL,
    EstimatedCost decimal(10,2)  NULL,
    FinalCost decimal(10,2)  NULL,
    CONSTRAINT WorkOrder_pk PRIMARY KEY (Id)
);


CREATE TABLE WorkOrderAssigment (
    Id int  NOT NULL AUTO_INCREMENT,
    WorkOrder_Id int  NOT NULL,
    Mechanic_User_Id int  NOT NULL,
    PlannedHours decimal(5,2)  NULL,
    ActualHours decimal(5,2)  NULL,
    CONSTRAINT WorkOrderAssigment_pk PRIMARY KEY (Id)
);

ALTER TABLE User ADD CONSTRAINT User_Role FOREIGN KEY User_Role (Role_id)
    REFERENCES Role (id);

ALTER TABLE Vehicle ADD CONSTRAINT Vehicle_User FOREIGN KEY Vehicle_User (OwnerUserId)
    REFERENCES User (Id);


ALTER TABLE WorkOrderAssigment ADD CONSTRAINT WorkOrderAssigment_User FOREIGN KEY WorkOrderAssigment_User (Mechanic_User_Id)
    REFERENCES User (Id);


ALTER TABLE WorkOrderAssigment ADD CONSTRAINT WorkOrderAssigment_WorkOrder FOREIGN KEY WorkOrderAssigment_WorkOrder (WorkOrder_Id)
    REFERENCES WorkOrder (Id);


ALTER TABLE WorkOrder ADD CONSTRAINT WorkOrder_Status FOREIGN KEY WorkOrder_Status (Status_Id)
    REFERENCES Status (Id);


ALTER TABLE WorkOrder ADD CONSTRAINT WorkOrder_User FOREIGN KEY WorkOrder_User (CustomerUser_Id)
    REFERENCES User (Id);


ALTER TABLE WorkOrder ADD CONSTRAINT WorkOrder_Vehicle FOREIGN KEY WorkOrder_Vehicle (Vehicle_Id)
    REFERENCES Vehicle (Id);

INSERT INTO Role (id, Role) VALUES
(1, 'Customer'),
(2, 'Mechanic'),
(3, 'Admin');


INSERT INTO Status (Id, Status) VALUES
(1, 'Created'),
(2, 'AwaitingApproval'),
(3, 'Approved'),
(4, 'InProgress'),
(5, 'Completed'),
(6, 'Cancelled');

INSERT INTO User (Role_id, Email, Password, FirstName, LastName, Phone) VALUES
(3, 'admin@autoservice.pl',   '$2b$10$F3DgAtGz8pXdGSltKr0SJ.CaL.LtMI79J1eIiTimVSbtuiIsBsJzy', 'Adam', 'Kowalski',   '600111222'),
(2, 'mechanik@autoservice.pl',   '$2b$10$lKYNlQZj9LNFimHKJZmiROxhNOaattNqUOnxHRzGU0h9RoSXM6U/K', 'Marek','Kowalczyk','600222333'),
(2, 'mechanik2@autoservice.pl',   '$2b$10$lU7kKHPwET3UaH3EY75Xee7Zw3GWSae31so.U4ezfvBFQ81RwhiZq', 'Piotr','Nowak',  '600333444'),
(1, 'klient1@mail.pl',       '$2b$10$IfoqyzatwhnqoMZznSmvz.3bntMHkrOiJwi/pCKxJ2giFYpf6NNJW', 'Jan',  'Kowalski','600444555'),
(1, 'klient2@mail.pl',       '$2b$10$CWBDwMeD.oTyincBWEl.GeLxBh.SB9GP9yDkKlR3q7aDiyvYfZ9yO', 'Anna', 'Nowak',   '600555666');


INSERT INTO Vehicle (OwnerUserId, Brand, Model, Year, Mileage, PlateNumber, VIN) VALUES
(4, 'BMW',     'G20',      2020, 120000, 'WI1234A', 'WBA00000000000001'),
(4, 'Audi',    'A4',       2017, 180000, 'WI7777B', 'WAU00000000000002'),
(5, 'Toyota',  'Corolla',  2019,  95000, 'WI8888C', 'JTDBR000000000003');


INSERT INTO WorkOrder
(CustomerUser_Id, Vehicle_Id, Status_Id, CreatedAt, Description, EstimatedCost, FinalCost)
VALUES
(4, 1, 4, '2025-01-15 10:30:00',
 'Wymiana klocków hamulcowych oraz przegląd okresowy.',
 450.00, NULL),

(4, 2, 2, '2025-01-20 14:15:00',
 'Diagnostyka silnika - nierówna praca na biegu jałowym.',
 250.00, NULL),

(5, 3, 5, '2025-01-05 09:00:00',
 'Wymiana oleju + filtrów. Zlecenie zakończone.',
 180.00, 190.00);


INSERT INTO WorkOrderAssigment
(WorkOrder_Id, Mechanic_User_Id, PlannedHours, ActualHours)
VALUES
(1, 2, 2.00, NULL),
(2, 3, 1.50, NULL),
(3, 2, 1.00, 1.10);
