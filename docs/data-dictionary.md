
# Tower Conquest – Data Dictionary

This document describes the database tables, columns, data types, constraints, and relationships used in the Tower Conquest API.

## 1. Users Table

**Table Name:** `users`

Stores the account information of registered users, including hosts, administrators, and players.

| Column | Data Type | Constraints / Default | Description |
|---|---|---|---|
| user_id | INTEGER | Primary Key, Auto Increment | Unique user identifier |
| username | VARCHAR(255) | NOT NULL | User's username |
| school_id | VARCHAR(20) | NOT NULL, UNIQUE | Unique school identification number |
| full_name | VARCHAR(100) | NOT NULL | User's complete name |
| email | VARCHAR(255) | NOT NULL, UNIQUE | User's email address |
| role | VARCHAR(20) | NOT NULL, DEFAULT 'PLAYER' | User's assigned role |
| password_hash | VARCHAR(60) | NULL allowed | Hashed user password |
| created_at | TIMESTAMP | Automatically generated | Date and time the account was created |

## 2. Question Sets Table

**Table Name:** `question_sets`

Stores question set information created and managed by hosts.

| Column | Data Type | Constraints / Default | Description |
|---|---|---|---|
| set_id | INTEGER | Primary Key, Auto Increment | Unique question set identifier |
| host_id | INTEGER | NOT NULL, Foreign Key | ID of the user who owns the question set |
| title | VARCHAR(150) | NOT NULL | Title of the question set |
| subject | VARCHAR(50) | NULL allowed | Subject of the question set |
| is_public | BOOLEAN | NOT NULL, DEFAULT false | Indicates whether the question set is public |
| created_at | TIMESTAMP | Automatically generated | Date and time the question set was created |

## 3. Sessions Table

**Table Name:** `sessions`

Stores active Tower Conquest game session information, including the host, join code, game status, and tower health.

| Column | Data Type | Constraints / Default | Description |
|---|---|---|---|
| session_id | INTEGER | Primary Key, Auto Increment, NOT NULL | Unique game session identifier |
| host_id | INTEGER | NOT NULL, Foreign Key | ID of the user hosting the game |
| question_set_id | INTEGER | NULL allowed, according to the current model | ID of the question set used in the game |
| join_code | VARCHAR(6) | NOT NULL, UNIQUE | Code used by players to join the session |
| status | VARCHAR(50) | NOT NULL, DEFAULT 'LOBBY' | Current status of the game session |
| current_wave | INTEGER | NOT NULL, DEFAULT 1 | Current wave of the game |
| tower_health | INTEGER | NOT NULL, DEFAULT 100 | Current health of the tower |
| created_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the session was created |

**Foreign Key:** `host_id` references `users.user_id`.

**Delete Rule:** RESTRICT.

**Update Rule:** CASCADE.

## 4. Players Table

**Table Name:** `players`

Stores player information and game progress for each session.

| Column | Data Type | Constraints / Default | Description |
|---|---|---|---|
| player_id | INTEGER | Primary Key, Auto Increment | Unique player record identifier |
| user_id | INTEGER | NOT NULL, Foreign Key | ID of the registered user |
| session_id | INTEGER | NOT NULL, Foreign Key | ID of the game session joined |
| nickname | VARCHAR(30) | NULL allowed | Player's nickname in the game |
| score | INTEGER | NOT NULL, DEFAULT 0 | Player's current score |
| level | INTEGER | NOT NULL, DEFAULT 1 | Player's current level |
| created_at | TIMESTAMP | Automatically generated | Date and time the player record was created |

## 5. Game Sessions Table (Legacy)

**Table Name:** `game_sessions`

This is an older table retained in the database. The updated Tower Conquest API uses the `sessions` table instead.

| Column | Data Type | Constraints / Default | Description |
|---|---|---|---|
| id | INTEGER | Primary Key, Auto Increment, NOT NULL | Unique record identifier |
| game_id | INTEGER | NOT NULL | Game identifier |
| user_id | INTEGER | NOT NULL | User identifier |
| created_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Record creation date |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Last update date |

**Unique Constraint:** The combination of `game_id` and `user_id` must be unique.

This prevents duplicate entries for the same user and game.

## 6. Leaderboard Table

**Table Name:** `leaderboard`

Stores the scores of users in each game.

| Column | Data Type | Constraints / Default | Description |
|---|---|---|---|
| id | INTEGER | Primary Key, Auto Increment, NOT NULL | Unique leaderboard record identifier |
| game_id | INTEGER | NOT NULL | Game identifier |
| user_id | INTEGER | NOT NULL | User identifier |
| score | INTEGER | NOT NULL, DEFAULT 0 | User's game score |
| created_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Record creation date |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Last update date |

## 7. Game Settings Table

**Table Name:** `game_settings`

Stores the audio and sound settings of the game.

| Column | Data Type | Constraints / Default | Description |
|---|---|---|---|
| setting_id | INTEGER | Primary Key, Auto Increment, NOT NULL | Unique settings record identifier |
| music_volume | INTEGER | DEFAULT 80 | Background music volume |
| sfx_volume | INTEGER | DEFAULT 100 | Sound effects volume |
| is_muted | BOOLEAN | DEFAULT false | Indicates whether game audio is muted |
| created_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Record creation date |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Last update date |

## 8. Table Relationships

The database uses the following relationships:

- One user can create many question sets.
- One user can host many game sessions.
- One question set can be used in many game sessions.
- One game session can have many players.
- One user can have many player records.
- The `game_sessions` legacy table has a unique combination of `game_id` and `user_id`.

## 9. Database Information

- **Database Management System:** PostgreSQL
- **ORM:** Sequelize
- **Backend:** Node.js and Express.js
- **Primary Keys:** Automatically generated integer IDs
- **Timestamps:** Tables use `created_at` to record creation dates.
- **Updated Timestamps:** Some tables also use `updated_at` to record the last update date.
