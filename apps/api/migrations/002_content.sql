CREATE TABLE IF NOT EXISTS schema_migrations (
 version VARCHAR(64) PRIMARY KEY, checksum CHAR(64) NOT NULL, applied_at DATETIME(3) NOT NULL
)
-- statement
CREATE TABLE IF NOT EXISTS poi_guides (
 release_id VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
 poi_id VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
 editorial JSON NOT NULL, story JSON NOT NULL, cover_meta JSON NOT NULL,
 cover MEDIUMBLOB NOT NULL, digest CHAR(64) NOT NULL,
 PRIMARY KEY(release_id,poi_id),
 FOREIGN KEY(release_id,poi_id) REFERENCES dataset_release_poi(release_id,poi_id)
)
-- statement
CREATE TABLE IF NOT EXISTS map_utilities (
 release_id VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
 source_id VARCHAR(128) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
 point JSON NOT NULL, digest CHAR(64) NOT NULL,
 PRIMARY KEY(release_id,source_id), FOREIGN KEY(release_id) REFERENCES dataset_releases(release_id)
)
-- statement
CREATE TABLE IF NOT EXISTS release_context (
 release_id VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
 metadata JSON NOT NULL, attribution JSON NOT NULL, digest CHAR(64) NOT NULL,
 FOREIGN KEY(release_id) REFERENCES dataset_releases(release_id)
)
