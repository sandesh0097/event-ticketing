-- This is an empty migration.

CREATE FUNCTION set_ticket_code() RETURNS trigger AS $$
BEGIN
  NEW.code := 'TKT-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 10));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER ticket_code_trigger
BEFORE INSERT ON "Ticket"
FOR EACH ROW WHEN (NEW.code IS NULL)
EXECUTE FUNCTION set_ticket_code();