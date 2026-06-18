import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Mail,
  PhoneCall,
  RadioTower,
  Sheet,
  Wrench
} from "lucide-react";
import {
  buildDispatcherEmail,
  countLeadsByUrgency,
  formatField,
  formatTimestamp,
  getLatestUrgentLead,
  sampleLeads
} from "../lib/leads";

const latestUrgentLead = getLatestUrgentLead(sampleLeads);
const counts = countLeadsByUrgency(sampleLeads);
const alertPreview = latestUrgentLead ? buildDispatcherEmail(latestUrgentLead) : undefined;

const flowSteps = [
  { label: "Caller phones", detail: "U.S. Retell number", icon: PhoneCall },
  { label: "Retell qualifies", detail: "HVAC, plumbing, electrical", icon: RadioTower },
  { label: "n8n routes", detail: "Final analyzed event only", icon: Wrench },
  { label: "Dispatch alert", detail: "Sheet row and email", icon: Mail }
];

export default function Home() {
  return (
    <main className="page-shell">
      <section className="topbar" aria-label="Demo status">
        <div>
          <p className="eyebrow">CallRandy demo dashboard</p>
          <h1>AI receptionist intake for home-service calls</h1>
        </div>
        <div className="status-pill">
          <CheckCircle2 aria-hidden="true" size={18} />
          Sanitized sample view
        </div>
      </section>

      <section className="metrics" aria-label="Lead summary">
        <Metric label="Emergency" value={counts.emergency} tone="danger" />
        <Metric label="Same day" value={counts.sameDay} tone="warning" />
        <Metric label="Standard" value={counts.standard} tone="neutral" />
        <Metric label="Demo calls" value={sampleLeads.length} tone="success" />
      </section>

      <section className="flow-band" aria-label="System flow">
        {flowSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div className="flow-step" key={step.label}>
              <Icon aria-hidden="true" size={22} />
              <div>
                <strong>{step.label}</strong>
                <span>{step.detail}</span>
              </div>
              {index < flowSteps.length - 1 ? <ArrowRight className="flow-arrow" aria-hidden="true" /> : null}
            </div>
          );
        })}
      </section>

      <div className="workspace-grid">
        <section className="lead-panel" aria-labelledby="lead-table-title">
          <div className="section-header">
            <div>
              <p className="eyebrow">Google Sheet schema</p>
              <h2 id="lead-table-title">Captured leads</h2>
            </div>
            <Sheet aria-hidden="true" size={22} />
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Service</th>
                  <th>Urgency</th>
                  <th>Customer</th>
                  <th>Issue</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {sampleLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td>{formatTimestamp(lead.createdAt)}</td>
                    <td>{lead.serviceType}</td>
                    <td>
                      <span className={`urgency ${lead.urgency}`}>{lead.urgency}</span>
                    </td>
                    <td>{formatField(lead.customerName)}</td>
                    <td>{formatField(lead.issueSummary)}</td>
                    <td>{lead.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="detail-panel" aria-label="Latest urgent lead and email preview">
          <div className="section-header">
            <div>
              <p className="eyebrow">Dispatcher view</p>
              <h2>Latest urgent lead</h2>
            </div>
            <AlertTriangle aria-hidden="true" size={22} />
          </div>

          {latestUrgentLead ? (
            <div className="lead-detail">
              <p className="lead-name">{latestUrgentLead.customerName}</p>
              <dl>
                <div>
                  <dt>Service</dt>
                  <dd>{latestUrgentLead.serviceType}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{latestUrgentLead.phone}</dd>
                </div>
                <div>
                  <dt>Address/ZIP</dt>
                  <dd>{formatField(latestUrgentLead.addressOrZip)}</dd>
                </div>
                <div>
                  <dt>Callback</dt>
                  <dd>{latestUrgentLead.callbackWindow}</dd>
                </div>
              </dl>

              <div className="email-preview">
                <p className="email-subject">{alertPreview?.subject}</p>
                <pre>{alertPreview?.body}</pre>
              </div>
            </div>
          ) : null}
        </aside>
      </div>
    </main>
  );
}

function Metric({
  label,
  value,
  tone
}: {
  label: string;
  value: number;
  tone: "danger" | "warning" | "neutral" | "success";
}) {
  return (
    <article className={`metric-card ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}
