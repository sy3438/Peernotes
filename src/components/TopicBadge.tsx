interface TopicBadgeProps {
  topic: string;
}

export function TopicBadge({ topic }: TopicBadgeProps) {
  return <li className="topic-badge">{topic}</li>;
}
