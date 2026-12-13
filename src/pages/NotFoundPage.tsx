import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';

export function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      message="The page you requested is not part of PeerNotes."
      action={
        <Link className="button button-primary" to="/">
          Back to Find Notes
        </Link>
      }
    />
  );
}
