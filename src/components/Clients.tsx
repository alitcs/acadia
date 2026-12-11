import type { Client } from '../models';
import { AssetImage } from './AssetImage';

export function Clients({ records }: { records: Client[] }) {
  const visible = records.filter(client => client.published).sort((a, b) => a.order - b.order);
  return <section className="clients" id="clients" tabIndex={-1} aria-labelledby="clients-heading">
    <div className="container">
      <div className="clients-heading">
        <h2 id="clients-heading">In good company.</h2>
      </div>
      <ul className="client-wall" aria-label="Past clients">
        {visible.map(client => {
          const mark = client.logo
            ? <span className="client-logo-frame"><AssetImage image={{ ...client.logo, alt: client.name }} sizes="(max-width: 700px) 35vw, 20vw" className="client-logo"/></span>
            : <div className={`wordmark wordmark--${client.wordmark}`} role="img" aria-label={client.name}>
              <span aria-hidden="true">{client.displayName}</span>
              {client.descriptor && <small aria-hidden="true">{client.descriptor}</small>}
            </div>;
          return <li key={client.id} className="client-cell">
            {client.website
              ? <a className="client-link" href={client.website} target="_blank" rel="noopener noreferrer" aria-label={`${client.name} (opens in a new tab)`}>
                {mark}
              </a>
              : mark}
          </li>;
        })}
      </ul>
    </div>
  </section>;
}
