import {randomUUID} from 'node:crypto';

export const companionSchema=[
  `CREATE TABLE IF NOT EXISTS lup_companion_invitations (
    owner_id VARCHAR(128) COLLATE utf8mb4_bin PRIMARY KEY,
    invitation_id CHAR(36) CHARACTER SET ascii NOT NULL UNIQUE,
    sender_email VARCHAR(254) COLLATE utf8mb4_bin NOT NULL,
    target_email VARCHAR(254) COLLATE utf8mb4_bin NOT NULL,
    status VARCHAR(10) NOT NULL, INDEX lup_companion_inbox(target_email,status)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  // Old choices are already consent from the sender. Use only a verified
  // account address. A later sign-in also restores choices lacking an address.
  `INSERT IGNORE INTO lup_companion_invitations(owner_id,invitation_id,sender_email,target_email,status)
   SELECT m.user_id,UUID(),LOWER(TRIM(COALESCE(n.email,w.email))),
     LOWER(TRIM(JSON_UNQUOTE(JSON_EXTRACT(m.data_json,'$.preferredPartnerEmail')))),'pending'
   FROM lup_member_data m LEFT JOIN lup_companion_invitations i ON i.owner_id=m.user_id
   LEFT JOIN lup_play_notices n ON n.user_id=m.user_id
   LEFT JOIN lup_mail_outbox w ON w.id=SHA2(CONCAT('welcome:',m.user_id),256) AND w.type='welcome'
   WHERE i.owner_id IS NULL AND COALESCE(n.email,w.email) IS NOT NULL
     AND JSON_TYPE(JSON_EXTRACT(m.data_json,'$.preferredPartnerEmail'))='STRING'`
];

export function companionStore(query){
  return {
    async setCompanionInvite(owner,from,to){
      if(!to){await query('DELETE FROM lup_companion_invitations WHERE owner_id=?',[owner]);return;}
      await query(`INSERT INTO lup_companion_invitations(owner_id,invitation_id,sender_email,target_email,status)
        VALUES(?,?,?,?,'pending') ON DUPLICATE KEY UPDATE
        invitation_id=IF(target_email=VALUES(target_email),invitation_id,VALUES(invitation_id)),
        status=IF(target_email=VALUES(target_email),status,'pending'),sender_email=VALUES(sender_email),target_email=VALUES(target_email)`,
        [owner,randomUUID(),from,to]);
      await query(`UPDATE lup_companion_invitations a JOIN lup_companion_invitations b
        ON b.sender_email=a.target_email AND b.target_email=a.sender_email AND b.owner_id<>a.owner_id
        SET a.status='accepted',b.status='accepted' WHERE a.owner_id=? AND (a.status<>'accepted' OR b.status<>'accepted')`,[owner]);
    },
    async companionInbox(uid,email){
      const rows=await query(`SELECT i.invitation_id AS id,i.sender_email AS email,p.name FROM lup_companion_invitations i
        JOIN lup_profiles p ON p.user_id=i.owner_id WHERE i.target_email=? AND i.owner_id<>? AND i.status='pending'
        AND NOT EXISTS (SELECT 1 FROM lup_companion_invitations own WHERE own.owner_id=? AND own.target_email=i.sender_email)
        ORDER BY p.name,i.invitation_id`,[email,uid,uid]);
      return rows.map(row=>({...row,name:firstName(row.name)}));
    },
    async companionStatus(uid){
      const [row]=await query(`SELECT a.status,EXISTS(SELECT 1 FROM lup_companion_invitations b
        WHERE b.sender_email=a.target_email AND b.target_email=a.sender_email AND b.owner_id<>a.owner_id) AS mutual
        FROM lup_companion_invitations a WHERE a.owner_id=?`,[uid]);
      return row?(row.mutual?'accepted':row.status==='accepted'?'ended':row.status):null;
    },
    async lockCompanionInvite(id,recipient){
      const [row]=await query(`SELECT owner_id AS owner,sender_email AS email,status FROM lup_companion_invitations
        WHERE invitation_id=? AND target_email=? FOR UPDATE`,[id,recipient]);
      return row;
    },
    async declineCompanionInvite(id){await query("UPDATE lup_companion_invitations SET status='declined' WHERE invitation_id=?",[id]);}
  };
}

export function firstName(value){
  return typeof value==='string'&&!value.includes('@')?value.trim().split(/\s+/u)[0]:'';
}
