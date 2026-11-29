
import { Inbox } from "lucide-react";

function EmptyState({
  title = "Nothing here yet",
  description = "There is no information to display right now.",
  action
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Inbox size={30} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  );
}

export default EmptyState;
