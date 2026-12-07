import { Icon } from './Icon';

export function ProgrammeFacts({
  status,
}: {
  status: 'open' | 'closed' | 'unconfirmed';
}) {
  return (
    <>
      <p className={`intake-state ${status === 'open' ? 'is-open' : ''}`}>
        <Icon name={status === 'unconfirmed' ? 'clock' : 'calendar'} />
        <span>
          <strong>Applications</strong>
          {status === 'open'
            ? 'Applications open'
            : status === 'closed'
              ? 'Applications closed'
              : 'Availability awaiting confirmation'}
        </span>
      </p>
      <dl className="programme-facts">
        <div>
          <dt>
            <Icon name="calendar" />
            Schedule
          </dt>
          <dd>To be confirmed</dd>
        </div>
        <div>
          <dt>
            <Icon name="clock" />
            Duration
          </dt>
          <dd>To be confirmed</dd>
        </div>
        <div>
          <dt>
            <Icon name="document" />
            Fees
          </dt>
          <dd>To be confirmed</dd>
        </div>
      </dl>
    </>
  );
}
