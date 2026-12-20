# Part 1 & 2 — ERD and Schema Mapping

## Part 1: ERD for Musicana Records

**Entities and attributes**

- **Musician**(MusicianID (PK), Name, Street, City, PhoneNumber)
- **Instrument**(InstrumentName (PK), MusicalKey)
- **Album**(AlbumID (PK), Title, CopyrightDate)
- **Song**(SongTitle (PK), Author)

**Relationships and cardinalities**

| Relationship | Between | Cardinality | Notes |
|---|---|---|---|
| Plays | Musician — Instrument | M : N | a musician plays many instruments, an instrument is played by many musicians |
| Contains | Album — Song | 1 : N | a song cannot appear on more than one album |
| Performs | Musician — Song | M : N | a song can have several performers, a musician performs many songs |
| Produces | Musician — Album | 1 : N | each album has exactly one producer, a producer can produce many albums |

### Mermaid ER diagram

```mermaid
erDiagram
    MUSICIAN {
        int MusicianID PK
        string Name
        string Street
        string City
        string PhoneNumber
    }
    INSTRUMENT {
        string InstrumentName PK
        string MusicalKey
    }
    ALBUM {
        int AlbumID PK
        string Title
        date CopyrightDate
        int ProducerID FK
    }
    SONG {
        string SongTitle PK
        string Author
        int AlbumID FK
    }

    MUSICIAN }o--o{ INSTRUMENT : "plays"
    MUSICIAN }o--o{ SONG : "performs"
    MUSICIAN ||--o{ ALBUM : "produces"
    ALBUM ||--o{ SONG : "contains"
```

(View this diagram by pasting the code block into https://mermaid.live, or any ERD tool such as draw.io / Lucidchart, if your instructor wants a drawn diagram rather than this text/mermaid version.)

---

## Part 2: Relational Schema Mapping for the User–Product ERD

Given ERD: **User (1) —< Own >— (n) Product**, a one-to-many relationship (one user can own many products).

### Mapping rule applied

For a 1:N relationship, the foreign key goes on the "many" side. So `UserID` becomes a foreign key on the **Products** table — no separate junction table is needed.

### Resulting tables

```sql
CREATE TABLE Users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    firstName VARCHAR(100) NOT NULL,
    lastName VARCHAR(100) NOT NULL,
    userName VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL
);

CREATE TABLE Products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    isDeleted BOOLEAN NOT NULL DEFAULT FALSE,
    UserID INT NOT NULL,
    FOREIGN KEY (UserID) REFERENCES Users(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);
```

### Mermaid diagram of the mapped schema

```mermaid
erDiagram
    USERS {
        int id PK
        string firstName
        string lastName
        string userName
        string email
        string phone
        string password
        string role
    }
    PRODUCTS {
        int id PK
        string name
        decimal price
        int stock
        boolean isDeleted
        int UserID FK
    }
    USERS ||--o{ PRODUCTS : "owns"
```
