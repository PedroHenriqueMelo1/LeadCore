const createLeadsTable = `
CREATE TABLE IF NOT EXISTS leads (
    id SERIAL PRIMARY KEY,
    remote_jid VARCHAR(255) NOT NULL UNIQUE,
    instance_name VARCHAR(255) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'em_atendimento',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
`

export default createLeadsTable