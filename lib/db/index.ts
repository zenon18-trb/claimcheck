import {DatabaseSync} from 'node:sqlite';
import path from 'node:path';import fs from 'node:fs';
let db:DatabaseSync|undefined;
export function getDb():DatabaseSync{
 if(db)return db;
 const dir=path.join(process.cwd(),'data');fs.mkdirSync(dir,{recursive:true});
 const connection=new DatabaseSync(path.join(dir,'claimcheck.sqlite'));connection.exec('PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL;');
 connection.exec(`CREATE TABLE IF NOT EXISTS checks(id TEXT PRIMARY KEY, document TEXT NOT NULL, created_at TEXT NOT NULL); CREATE TABLE IF NOT EXISTS sources(id TEXT PRIMARY KEY, check_id TEXT NOT NULL, name TEXT NOT NULL, text TEXT NOT NULL, pages TEXT NOT NULL DEFAULT '[]', link TEXT, fictional INTEGER NOT NULL DEFAULT 0); CREATE TABLE IF NOT EXISTS claims(id TEXT PRIMARY KEY, check_id TEXT NOT NULL, body TEXT NOT NULL, start INTEGER NOT NULL, end INTEGER NOT NULL, verdict TEXT NOT NULL, reason TEXT NOT NULL, confidence TEXT NOT NULL, evidence TEXT);`);
 db=connection;return connection;
}
