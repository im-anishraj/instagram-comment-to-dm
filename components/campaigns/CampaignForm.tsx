"use client";

/**
 * CampaignForm Page
 *
 * Form to create a new campaign with goal, account, post picker, keywords, DM message, and active state.
 */

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import AccountSelect, { type AccountOption } from "@/components/account-select";
import KeywordInput from "@/components/keyword-input";
import PostPicker from "@/components/post-picker";
import { getCampaignTemplate } from "@/lib/templates/campaign-templates";
import {
  extractFirstUrl,
  replaceUrlWithTrackedPlaceholder,
} from "@/lib/tracking/message";

type AutomationWithRelations = {
  id: string;
  name: string;
  goal: string | null;
  postId: string;
  postUrl: string | null;
  postThumbnailUrl: string | null;
  postMediaUrl: string | null;
  keywords: string[];
  dmMessage: string;
  commentReplyEnabled: boolean;
  commentReply1: string | null;
  commentReply2: string | null;
  commentReply3: string | null;
  trackedLinks: {
    destinationUrl: string;
  }[];
  wholeWordMatch: boolean;
  isActive: boolean;
  instagramAccountId: string;
};

interface CampaignFormProps {
  mode: "create" | "edit";
  automation?: AutomationWithRelations;
}

export default function CampaignForm({ mode, automation }: CampaignFormProps) {
  // 1. Hooks
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedTemplate = getCampaignTemplate(searchParams.get("template"));
  const templateDestinationUrl = selectedTemplate
    ? extractFirstUrl(selectedTemplate.dmMessage)
    : null;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState(
    automation?.name ?? selectedTemplate?.title ?? ""
  );
  const [goal, setGoal] = useState(
    automation?.goal ?? selectedTemplate?.goal ?? ""
  );
  const [keywords, setKeywords] = useState(
    automation?.keywords ?? selectedTemplate?.keywords ?? []
  );
  const [dmMessage, setDmMessage] = useState(
    automation
      ? automation.dmMessage
      : selectedTemplate
      ? replaceUrlWithTrackedPlaceholder(
          selectedTemplate.dmMessage,
          templateDestinationUrl
        )
      : ""
  );

  const [commentReplyEnabled, setCommentReplyEnabled] = useState(
    automation?.commentReplyEnabled ?? false
  );

  const [commentReply1, setCommentReply1] = useState(
    automation?.commentReply1 ?? ""
  );
  const [commentReply2, setCommentReply2] = useState(
    automation?.commentReply2 ?? ""
  );
  const [commentReply3, setCommentReply3] = useState(
    automation?.commentReply3 ?? ""
  );
  const [trackedDestinationUrl, setTrackedDestinationUrl] = useState(
    automation?.trackedLinks?.[0]?.destinationUrl ??
      templateDestinationUrl ??
      ""
  );
  const [wholeWordMatch, setWholeWordMatch] = useState(
    automation?.wholeWordMatch ?? true
  );
  const [selectedAccountId, setSelectedAccountId] = useState(
    automation?.instagramAccountId ?? ""
  );
  const [isActive, setIsActive] = useState(automation?.isActive ?? true);
  const [accounts, setAccounts] = useState<AccountOption[]>([]);

  const [postId, setPostId] = useState<string | null>(
    automation?.postId ?? null
  );
  
  const [postThumbnailUrl, setPostThumbnailUrl] = useState(
  automation?.postThumbnailUrl ?? ""
);

const [postMediaUrl, setPostMediaUrl] = useState(
  automation?.postMediaUrl ?? ""
);

  const [postUrl, setPostUrl] = useState<string | undefined>(
    automation?.postUrl ?? undefined
  );

  // 2. useEffect
  useEffect(() => {
    fetch("/api/dashboard/stats")
      .then((res) => res.json())
      .then((payload) => {
        if (payload.success) {
          const nextAccounts = payload.data.instagramAccounts ?? [];
          setAccounts(nextAccounts);
          if (mode === "create") {
            setSelectedAccountId(
              payload.data.selectedInstagramAccountId ??
                nextAccounts[0]?.id ??
                ""
            );
          }
        }
      })
      .catch(() => {
        setAccounts([]);
        setSelectedAccountId("");
      });
  }, []);

  // 3. Helper functions
  function handleAccountChange(accountId: string) {
    setSelectedAccountId(accountId);
    setPostId(null);
    setPostUrl(undefined);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name || !goal || !postId || keywords.length === 0 || !dmMessage) {
      setError("Please fill in all required fields");
      return;
    }

    if (
      commentReplyEnabled &&
      !commentReply1.trim() &&
      !commentReply2.trim() &&
      !commentReply3.trim()
    ) {
      setError("Please enter at least one public comment reply.");
      return;
    }

    setSaving(true);

try {
  const url =
    mode === "create"
      ? "/api/automations"
      : `/api/automations?id=${automation!.id}`;

  const method = mode === "create" ? "POST" : "PATCH";

  const body =
    mode === "create"
      ? {
          name,
          goal,
          instagramAccountId: selectedAccountId,
          postId,
          postUrl: postUrl ?? null,
          postThumbnailUrl,
          postMediaUrl,
          keywords,
          dmMessage,
          commentReplyEnabled,
          commentReply1: commentReply1 || null,
          commentReply2: commentReply2 || null,
          commentReply3: commentReply3 || null,
          trackedDestinationUrl: trackedDestinationUrl || null,
          wholeWordMatch,
          isActive,
        }
      : {
          name,
          goal,
          keywords,
          dmMessage,
          commentReplyEnabled,
          commentReply1: commentReply1 || null,
          commentReply2: commentReply2 || null,
          commentReply3: commentReply3 || null,
          trackedDestinationUrl: trackedDestinationUrl || null,
          wholeWordMatch,
          isActive,
        };

  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (data.success) {
    router.push("/campaigns");
  } else {
    setError(
      data.error ??
        (mode === "create"
          ? "Failed to create campaign"
          : "Failed to update campaign")
    );
  }
} catch {
  setError(
    mode === "create"
      ? "Failed to create campaign"
      : "Failed to update campaign"
  );
} finally {
  setSaving(false);
}
}

  // 4. JSX
  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <form onSubmit={handleSubmit} className="space-y-8">
        {error && (
          <div className="p-4 rounded-xl bg-error/10 border border-error/20 text-error text-sm">
            {error}
          </div>
        )}

        {mode === "create" && selectedTemplate && (
          <div className="border border-cyan-200/20 bg-cyan-300/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-cyan-100">
              Template loaded
            </p>
            <p className="mt-2 text-sm font-semibold text-white">
              {selectedTemplate.title}
            </p>
            <p className="mt-1 text-xs leading-5 text-zinc-300">
              Pick the Instagram post or reel, adjust the copy, and launch when
              the connection is ready.
            </p>
          </div>
        )}

        {/* Name */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Campaign Name <span className="text-error">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Product launch link drop"
            className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-sm text-foreground placeholder:text-zinc-500 focus:border-accent/40 focus:outline-none transition-colors"
            maxLength={100}
          />
        </div>

        {/* Goal */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Campaign Goal <span className="text-error">*</span>
          </label>
          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-sm text-foreground focus:border-accent/40 focus:outline-none transition-colors"
          >
            <option value="">Select a goal</option>
            <option value="Lead magnet delivery">Lead magnet delivery</option>
            <option value="Product link request">Product link request</option>
            <option value="Price or availability reply">
              Price or availability reply
            </option>
            <option value="Launch waitlist">Launch waitlist</option>
            <option value="Agency client campaign">
              Agency client campaign
            </option>
          </select>
        </div>

        {/* Instagram Account */}
        <div className="space-y-2">
          <p className="block text-sm font-medium text-foreground">
            Instagram Account <span className="text-error">*</span>
          </p>
          {accounts.length > 0 ? (
            <AccountSelect
              accounts={accounts}
              value={selectedAccountId}
              onChange={handleAccountChange}
              disabled={mode === "edit"}
              includeAll={false}
              label="Connected profile"
            />
          ) : (
            <div className="rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground">
              Connect Instagram before launching a campaign
            </div>
          )}
        </div>

{/* Post Picker */}
<div className="space-y-2">
  <label className="block text-sm font-medium text-foreground">
    Campaign Post Or Reel <span className="text-error">*</span>
  </label>

  {mode === "create" ? (
    <>
      <p className="text-xs text-muted mb-3">
        Choose which Instagram post or reel should trigger the campaign.
      </p>

      <div className="glass rounded-xl p-4">
        <PostPicker
          selectedPostId={postId}
          instagramAccountId={selectedAccountId}
          onSelect={(post) => {
            setPostId(post.id);
            setPostUrl(post.permalink);
            setPostThumbnailUrl(post.thumbnail_url ?? post.media_url ?? "");
            setPostMediaUrl(post.media_url ?? "");
          }}
        />
      </div>
    </>
  ) : (
    <div className="glass rounded-xl p-4">
      <div className="flex gap-4 items-start">
        <div className="w-28 h-28 shrink-0 rounded-xl overflow-hidden border border-border bg-zinc-900">
          {postThumbnailUrl ? (
            <img
              src={postThumbnailUrl}
              alt="Campaign Post"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs text-muted">
              No Preview
            </div>
          )}
        </div>

        <div className="flex-1">
          <h3 className="font-medium text-foreground">
            Campaign Post / Reel
          </h3>

          <p className="mt-2 text-sm text-muted">
            This campaign is permanently linked to this Instagram post.
            To automate another post or reel, create a new campaign.
          </p>

          {postUrl && (
            <a
              href={postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center text-sm font-medium text-accent hover:underline"
            >
              View on Instagram →
            </a>
          )}
        </div>
      </div>
    </div>
  )}
</div>
        {/* Keywords */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Comment Keywords <span className="text-error">*</span>
          </label>
          <p className="text-xs text-muted mb-1">
            When someone comments any of these keywords, the campaign sends the
            private reply.
          </p>
          <KeywordInput keywords={keywords} onChange={setKeywords} />
        </div>

        {/* DM Message */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Private Reply Message <span className="text-error">*</span>
          </label>
          <textarea
            value={dmMessage}
            onChange={(e) => setDmMessage(e.target.value)}
            placeholder="Hey {username}! Here's the link you asked for: https://..."
            rows={4}
            className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-sm text-foreground placeholder:text-zinc-500 focus:border-accent/40 focus:outline-none transition-colors resize-none"
            maxLength={1000}
          />
          <p className="text-xs text-muted">
            Use {"{username}"} to personalize with the commenter's name.
          </p>
        </div>

        {/* Comment Reply */}
        <div className="space-y-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <button
              type="button"
              onClick={() => setCommentReplyEnabled(!commentReplyEnabled)}
              className={`
        relative w-11 h-6 rounded-full transition-colors
        ${commentReplyEnabled ? "bg-accent" : "bg-zinc-700"}
      `}
            >
              <span
                className={`
          absolute top-1 w-4 h-4 rounded-full bg-white transition-transform
          ${commentReplyEnabled ? "left-6" : "left-1"}
        `}
              />
            </button>

            <div>
              <span className="text-sm font-medium">Public Comment Reply</span>

              <p className="text-xs text-muted">
                After sending the DM, reply publicly to the comment.
              </p>
            </div>
          </label>

          {commentReplyEnabled && (
            <div className="space-y-3">
              <textarea
                value={commentReply1}
                onChange={(e) => setCommentReply1(e.target.value)}
                placeholder="Hey {username}! DM Sent 😊"
                rows={2}
                className="w-full px-4 py-3 rounded-xl bg-surface border border-border"
              />

              <textarea
                value={commentReply2}
                onChange={(e) => setCommentReply2(e.target.value)}
                placeholder="Check DM 📩"
                rows={2}
                className="w-full px-4 py-3 rounded-xl bg-surface border border-border"
              />

              <textarea
                value={commentReply3}
                onChange={(e) => setCommentReply3(e.target.value)}
                placeholder="DMed you!"
                rows={2}
                className="w-full px-4 py-3 rounded-xl bg-surface border border-border"
              />

              <p className="text-xs text-muted">
                Use {"{username}"} to personalize with the commenter's name
                <br />
                One of these replies will be selected randomly after a
                successful DM.
              </p>
            </div>
          )}
        </div>

        {/* Tracked Link */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Tracked Destination URL
          </label>
          <input
            type="url"
            value={trackedDestinationUrl}
            onChange={(e) => setTrackedDestinationUrl(e.target.value)}
            placeholder="https://yourlink.com/offer"
            className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-sm text-foreground placeholder:text-zinc-500 focus:border-accent/40 focus:outline-none transition-colors"
          />
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted">
              Add{" "}
              <code className="px-1 py-0.5 rounded bg-surface-hover text-accent font-mono text-[11px]">
                {"{link}"}
              </code>{" "}
              to send the tracked redirect.
            </p>
            <button
              type="button"
              onClick={() =>
                setDmMessage((current) =>
                  current.includes("{link}")
                    ? current
                    : `${current.trim()} {link}`.trim()
                )
              }
              className="inline-flex items-center justify-center rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-border-hover hover:text-foreground"
            >
              Insert link token
            </button>
          </div>
        </div>

        {/* Options */}
        <div className="space-y-4">
          <label className="flex items-center gap-3 cursor-pointer group">
            <button
              type="button"
              onClick={() => setWholeWordMatch(!wholeWordMatch)}
              className={`
                relative w-11 h-6 rounded-full transition-colors
                ${wholeWordMatch ? "bg-accent" : "bg-zinc-700"}
              `}
            >
              <span
                className={`
                  absolute top-1 w-4 h-4 rounded-full bg-white transition-transform shadow-sm
                  ${wholeWordMatch ? "left-6" : "left-1"}
                `}
              />
            </button>
            <div>
              <span className="text-sm font-medium text-foreground">
                Whole word match
              </span>
              <p className="text-xs text-muted">
                {wholeWordMatch
                  ? '"linking" won\'t trigger "LINK"'
                  : '"linking" WILL trigger "LINK"'}
              </p>
            </div>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <button
              type="button"
              onClick={() => setIsActive(!isActive)}
              className={`
                relative w-11 h-6 rounded-full transition-colors
                ${isActive ? "bg-accent" : "bg-zinc-700"}
              `}
            >
              <span
                className={`
                  absolute top-1 w-4 h-4 rounded-full bg-white transition-transform shadow-sm
                  ${isActive ? "left-6" : "left-1"}
                `}
              />
            </button>
            <div>
              <span className="text-sm font-medium text-foreground">
                Launch active
              </span>
              <p className="text-xs text-muted">
                {isActive
                  ? "Campaign starts listening after creation"
                  : "Campaign is saved paused"}
              </p>
            </div>
          </label>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-4 pt-4 border-t border-border">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none"
          >
            {saving ? (
              <>
                <svg
                  className="w-4 h-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                {mode === "create" ? "Creating..." : "Saving..."}
              </>
            ) : mode === "create" ? (
              "Create Campaign"
            ) : (
              "Save Changes"
            )}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-3 rounded-xl text-sm font-medium text-muted hover:text-foreground hover:bg-surface-hover border border-border transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
