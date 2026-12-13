interface LoadingStateProps {
  label?: string;
}

export function LoadingState({ label = 'Loading notes…' }: LoadingStateProps) {
  return (
    <div className="status-panel" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <h2>{label}</h2>
      <p>Please wait while PeerNotes retrieves the latest information.</p>
    </div>
  );
}
