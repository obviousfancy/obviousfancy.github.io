import StatusPill from './StatusPill'

interface ProjectCardProps {
    title: string
    summary: string
    stack: string[]
    status?: 'ship' | 'beta' | 'alpha' | 'wip'
    role: string
    github?: string
    demo?: string
    url: string
}

export default function ProjectCard({ title, summary, stack, status, role, github, demo, url }: ProjectCardProps) {
    return (
        <div
            className="card card-glass fade-in"
            style={{ padding: 'var(--density-pad)', display: 'flex', flexDirection: 'column', height: '100%' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                <h3 style={{ fontSize: 15, margin: 0, minWidth: 0, overflowWrap: 'anywhere' }}>
                    <a href={url} style={{ color: 'var(--fg-0)' }}>{title}</a>
                </h3>
                {status && <StatusPill status={status} />}
            </div>

            <p style={{ fontSize: 12.5, color: 'var(--fg-1)', margin: '10px 0 12px', lineHeight: 1.6, fontFamily: 'var(--font-sans)' }}>
                {summary}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 'auto', marginBottom: 12 }}>
                {stack.map(s => (
                    <span key={s} className="tag">{s}</span>
                ))}
            </div>

            <div style={{ fontSize: 10.5, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)', display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <span>role · {role}</span>
                <span style={{ marginLeft: 'auto', display: 'flex', gap: 12 }}>
                    {demo && <a href={demo} style={{ color: 'var(--accent)' }}>→ ver</a>}
                    {github && <a href={github} style={{ color: 'var(--accent-3)' }}>→ GitHub</a>}
                </span>
            </div>
        </div>
    )
}
