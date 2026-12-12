CREATE TABLE IF NOT EXISTS schema_migrations (
 version VARCHAR(64) PRIMARY KEY, checksum CHAR(64) NOT NULL, applied_at DATETIME(3) NOT NULL
)
-- statement
CREATE TABLE IF NOT EXISTS poi_identity (poi_id VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY)
-- statement
CREATE TABLE IF NOT EXISTS dataset_releases (
 release_id VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY, manifest_sha256 CHAR(64) UNIQUE NOT NULL,
 state VARCHAR(16) NOT NULL, created_at DATETIME(3) NOT NULL, published_at DATETIME(3) NULL,
 CONSTRAINT release_state CHECK (state IN ('DRAFT','PUBLISHED')),
 CONSTRAINT release_published CHECK (state <> 'PUBLISHED' OR published_at IS NOT NULL)
)
-- statement
CREATE TABLE IF NOT EXISTS dataset_release_poi (
 release_id VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL, poi_id VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
 snapshot JSON NOT NULL, snapshot_sha256 CHAR(64) NOT NULL,
 PRIMARY KEY(release_id,poi_id), INDEX poi_release(poi_id,release_id),
 FOREIGN KEY(release_id) REFERENCES dataset_releases(release_id),
 FOREIGN KEY(poi_id) REFERENCES poi_identity(poi_id)
)
-- statement
CREATE TRIGGER published_release_update BEFORE UPDATE ON dataset_releases FOR EACH ROW
BEGIN
 IF OLD.state='PUBLISHED' THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='PUBLISHED_RELEASE_IMMUTABLE'; END IF;
END
-- statement
CREATE TRIGGER published_release_delete BEFORE DELETE ON dataset_releases FOR EACH ROW
BEGIN
 IF OLD.state='PUBLISHED' THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='PUBLISHED_RELEASE_IMMUTABLE'; END IF;
END
-- statement
CREATE TRIGGER published_snapshot_insert BEFORE INSERT ON dataset_release_poi FOR EACH ROW
BEGIN
 DECLARE parent_state VARCHAR(16);
 SELECT state INTO parent_state FROM dataset_releases WHERE release_id=NEW.release_id FOR SHARE;
 IF parent_state='PUBLISHED' THEN
 SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='PUBLISHED_SNAPSHOT_IMMUTABLE'; END IF;
END
-- statement
CREATE TRIGGER published_snapshot_update BEFORE UPDATE ON dataset_release_poi FOR EACH ROW
BEGIN
 DECLARE old_state VARCHAR(16);
 DECLARE new_state VARCHAR(16);
 SELECT state INTO old_state FROM dataset_releases WHERE release_id=OLD.release_id FOR SHARE;
 SELECT state INTO new_state FROM dataset_releases WHERE release_id=NEW.release_id FOR SHARE;
 IF old_state='PUBLISHED' OR new_state='PUBLISHED' THEN
 SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='PUBLISHED_SNAPSHOT_IMMUTABLE'; END IF;
END
-- statement
CREATE TRIGGER published_snapshot_delete BEFORE DELETE ON dataset_release_poi FOR EACH ROW
BEGIN
 DECLARE parent_state VARCHAR(16);
 SELECT state INTO parent_state FROM dataset_releases WHERE release_id=OLD.release_id FOR SHARE;
 IF parent_state='PUBLISHED' THEN
 SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='PUBLISHED_SNAPSHOT_IMMUTABLE'; END IF;
END
