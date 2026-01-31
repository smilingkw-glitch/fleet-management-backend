Table: trips
Columns:
- id (integer, primary key)
- user_id (integer, foreign key -> users.id)
- vehicle_id (integer, foreign key -> vehicles.id)
- start_location (text)
- end_location (text)
- start_time (timestamp)
- end_time (timestamp)
- status (text) // ongoing, completed, cancelled
