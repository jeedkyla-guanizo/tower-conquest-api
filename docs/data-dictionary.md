# Data dictionary

Generated from the database by `npm run docs:dictionary` on 2026-12-17, then described by hand.

### `answers`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `answer_id` | integer | no | auto number | PK | Unique identifier for each answer. |
| `player_id` | integer | no |  | FK REFERENCES players(player_id) ON UPDATE CASCADE ON DELETE CASCADE; UNIQUE (answers_player_question_unique) | Identifies the player who submitted the answer. |
| `question_id` | integer | no |  | FK REFERENCES questions(question_id) ON UPDATE CASCADE ON DELETE CASCADE; UNIQUE (answers_player_question_unique) | Identifies the question being answered. |
| `choice_id` | integer | no |  | FK REFERENCES choices(choice_id) ON UPDATE CASCADE ON DELETE RESTRICT | Identifies the selected choice. |
| `is_correct` | boolean | no |  |  | Indicates whether the selected choice is correct. |
| `points` | integer | no | `0` |  | Stores the points earned for the answer. |
| `elapsed_ms` | integer | no |  |  | Stores the time taken to answer in milliseconds. |
| `created_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the answer was created. |

### `choices`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `choice_id` | integer | no | auto number | PK | Unique identifier for each choice. |
| `question_id` | integer | no |  | FK REFERENCES questions(question_id) ON UPDATE CASCADE ON DELETE CASCADE | Identifies the question associated with the choice. |
| `choice_text` | character varying(255) | no |  |  | Stores the text of the choice. |
| `is_correct` | boolean | no | `false` |  | Indicates whether the choice is the correct answer |
| `position` | integer | no |  |  | Defines the display order of the choice. |
| `created_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the choice was created. |

### `game_sessions`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | integer | no | auto number | PK | Unique identifier for each game session record. |
| `game_id` | integer | no |  | UNIQUE (game_sessions_game_id_user_id_key) | Identifies the game associated with the record. |
| `user_id` | integer | no |  | UNIQUE (game_sessions_game_id_user_id_key) | Identifies the user associated with the game. |
| `created_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the record was created. |
| `updated_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the record was last updated. |

### `game_settings`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `setting_id` | integer | no | auto number | PK | Unique identifier for each game setting. |
| `music_volume` | integer | yes | `80` |  | Stores the background music volume level. |
| `sfx_volume` | integer | yes | `100` |  | Stores the sound effects volume level. |
| `is_muted` | boolean | yes | `false` |  | Indicates whether game audio is muted. |
| `created_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the settings were created. |
| `updated_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the settings were last updated. |

### `leaderboard`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | integer | no | auto number | PK | Unique identifier for each leaderboard record. |
| `game_id` | integer | no |  |  | Identifies the game associated with the leaderboard entry. |
| `user_id` | integer | no |  |  | Identifies the user listed on the leaderboard. |
| `score` | integer | no | `0` |  | Stores the user's game score. |
| `created_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the leaderboard record was created. |
| `updated_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the leaderboard record was last updated. |

### `players`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `player_id` | integer | no | auto number | PK | Unique identifier for each player record. |
| `session_id` | integer | no |  | FK REFERENCES sessions(session_id) ON UPDATE CASCADE ON DELETE CASCADE; UNIQUE (players_session_user_unique); UNIQUE (players_session_nickname_unique) | Identifies the game session joined by the player. |
| `user_id` | integer | no |  | FK REFERENCES users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT; UNIQUE (players_session_user_unique) | Identifies the user participating in the session. |
| `score` | integer | no | `0` |  | Stores the player's current score. |
| `level` | integer | no | `1` |  | Stores the player's current game level. |
| `created_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the player joined the session. |
| `nickname` | character varying(30) | yes |  | UNIQUE (players_session_nickname_unique) | Stores the player's nickname in the session. |
| `completed` | boolean | no | `false` |  | Indicates whether the player has completed the session. |

### `question_sets`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `set_id` | integer | no | auto number | PK | Unique identifier for each question set. |
| `host_id` | integer | no |  | FK REFERENCES users(user_id) ON UPDATE CASCADE ON DELETE CASCADE | Identifies the host who created the question set. |
| `title` | character varying(150) | no |  |  | Stores the title of the question set. |
| `subject` | character varying(50) | yes |  |  | Stores the subject or topic of the question set. |
| `is_public` | boolean | no | `false` |  | Indicates whether the question set is available to other users. |
| `created_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the question set was created. |
| `picture` | character varying(255) | yes |  |  | Stores the picture associated with the question set. |

### `questions`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `question_id` | integer | no | auto number | PK | Unique identifier for each question. |
| `set_id` | integer | no |  | Identifies the question set that contains the question. | Identifies the question set that contains the question. |
| `question_text` | text | no |  |  | Stores the text or content of the question. |
| `position` | integer | no |  |  | Defines the display order of the question in the set. |
| `created_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the question was created.|

### `sessions`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `session_id` | integer | no | auto number | PK | Unique identifier for each game session. |
| `host_id` | integer | no |  | FK REFERENCES users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT | Identifies the host who manages the session. |
| `join_code` | character varying(6) | no |  | UNIQUE (sessions_join_code_key) | Stores the unique code players use to join the session. |
| `status` | character varying(50) | no | `'LOBBY'` |  | Stores the current status of the game session. |
| `current_wave` | integer | no | `1` |  | Stores the current wave of the game. |
| `tower_health` | integer | no | `100` |  | Stores the tower's remaining health. |
| `created_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the game session was created. |
| `question_set_id` | integer | yes |  | FK REFERENCES question_sets(set_id) ON UPDATE CASCADE ON DELETE RESTRICT | Identifies the question set assigned to the session. |
| `ended_at` | timestamp with time zone | yes |  |  | Records when the game session ended. |
| `question_started_at` | timestamp with time zone | yes |  |  | Records when the current question started. |
| `current_position` | integer | yes |  |  | Stores the position of the current question in the session. |

### `users`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `user_id` | integer | no | auto number | PK | Unique identifier for each user. |
| `username` | character varying(255) | no |  |  | Stores the user's username for login and identification. |
| `full_name` | character varying(255) | yes |  |  | Stores the user's complete name. |
| `email` | character varying(255) | yes |  |  | Stores the user's email address. |
| `school_id` | character varying(255) | yes |  |  | Stores the user's school identification number. |
| `role` | character varying(255) | yes |  |  | Stores the user's assigned role in the system. |
| `created_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the user account was created. |
| `updated_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Records when the user account was last updated. |
| `password_hash` | character varying(60) | yes |  |  | Stores the hashed password used for authentication. |

