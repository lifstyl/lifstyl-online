import { signOut } from "@/auth";
import { getAgentNotifications } from "@/lib/content";
import { markMyNotificationsRead } from "@/lib/actions";

/**
 * "Signed in as …" strip with a sign-out control, plus any unread notices for
 * this agent.
 *
 * The notices live here rather than on one board so an agent sees them
 * whichever board they happen to open — someone taking their open house
 * shouldn't go unseen because they were looking at Buyer Wishlists.
 */
export async function AgentBar({
  name,
  isAdmin,
  agentId,
  redirectTo = "/office-exclusives",
}: {
  name: string;
  isAdmin: boolean;
  /** Undefined for the admin, who has no agent record to receive notices. */
  agentId?: number;
  redirectTo?: string;
}) {
  const notices = agentId ? await getAgentNotifications(agentId) : [];

  return (
    <div className="mb-8 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border bg-pure-white px-5 py-3">
        <p className="text-sm text-text-body">
          Signed in as <span className="font-medium text-navy">{name}</span>
          {isAdmin && (
            <span className="ml-2 rounded-full bg-navy/10 px-2 py-0.5 text-xs font-medium text-navy">
              Admin
            </span>
          )}
        </p>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo });
          }}
        >
          <button
            type="submit"
            className="text-sm text-text-muted underline-offset-2 transition hover:text-navy hover:underline"
          >
            Sign out
          </button>
        </form>
      </div>

      {notices.length > 0 && (
        <div className="rounded-sm border border-gold/40 border-l-2 border-l-gold bg-gold/5 px-5 py-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)]">
                {notices.length === 1
                  ? "1 update for you"
                  : `${notices.length} updates for you`}
              </p>
              <ul className="mt-2 flex flex-col gap-2">
                {notices.map((n) => (
                  <li key={n.id}>
                    <p className="text-sm font-medium text-navy">{n.title}</p>
                    {n.detail && (
                      <p className="text-sm text-text-body">{n.detail}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <form action={markMyNotificationsRead}>
              <button
                type="submit"
                className="shrink-0 rounded-sm border border-gold/50 px-3 py-1.5 text-sm text-navy transition hover:bg-gold/10"
              >
                Got it
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
