function CommandBlock({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-6 text-slate-100 sm:p-5">
      <code>{children}</code>
    </pre>
  )
}

export default function GitHubDemoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white to-[#f1f2f6] text-slate-900">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <header className="mb-10 max-w-3xl">
          <p className="inline-flex rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase leading-5 tracking-wide text-emerald-800">
            Developer reference
          </p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            GitHub Demo: Git Branch Workflows
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Copy-ready Git commands for committing and pushing work, merging
            changes between <code>developer</code> and <code>main</code>, and
            synchronizing local branches with <code>origin</code>.
          </p>
          <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            This page is intentionally marked <code>noindex</code> and is not
            listed in the sitemap. Search engines need to crawl the page to
            detect that directive; Search Console may take time to reflect it.
          </p>
        </header>

        <div className="space-y-6">
          <section
            aria-labelledby="commit-push"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <h2
              id="commit-push"
              className="text-xl font-semibold text-slate-950 sm:text-2xl"
            >
              1. Commit local changes and push
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Stage only the files you intend to commit, inspect the staged
              diff, then push the current branch to its matching branch on
              GitHub.
            </p>
            <div className="mt-5">
              <CommandBlock>{`git status --short --branch
git add -- path/to/file
git diff --cached --check
git diff --cached
git commit -m "Describe the change"
git push -u origin HEAD`}</CommandBlock>
            </div>
            <ol className="mt-5 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700 marker:font-semibold marker:text-emerald-800">
              <li>
                <code>git status --short --branch</code> shows the active
                branch and any modified or untracked files.
              </li>
              <li>
                <code>git add -- path/to/file</code> stages a specific file.
                Repeat the command for each intended file; avoid staging
                unrelated changes.
              </li>
              <li>
                <code>git diff --cached --check</code> checks staged changes
                for whitespace errors. <code>git diff --cached</code> lets you
                review exactly what will be committed.
              </li>
              <li>
                <code>git commit -m</code> creates a local commit with a
                descriptive message.
              </li>
              <li>
                <code>git push -u origin HEAD</code> pushes the current branch
                and sets its upstream on the first push. Later pushes can use
                <code> git push</code>.
              </li>
            </ol>
          </section>

          <section
            aria-labelledby="resolve-pr-conflicts"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <h2
              id="resolve-pr-conflicts"
              className="text-xl font-semibold text-slate-950 sm:text-2xl"
            >
              2. Resolve PR conflicts by merging main into developer
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              When a pull request from <code>developer</code> to
              <code> main</code> reports conflicts, merge the latest
              <code> origin/main</code> into the local PR branch. Resolve
              conflicts, test the result, and push <code>developer</code> so
              the pull request updates.
            </p>
            <div className="mt-5">
              <CommandBlock>{`git fetch origin
git switch developer
git pull --ff-only origin developer
git merge --no-ff --no-edit origin/main
# Resolve conflicts if Git stops, then run tests
git push origin developer`}</CommandBlock>
            </div>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700 marker:text-emerald-800">
              <li>
                <code>git fetch origin</code> refreshes
                <code> origin/main</code> and <code>origin/developer</code>{' '}
                without changing your working files.
              </li>
              <li>
                <code>git switch developer</code> selects the pull request’s
                source branch. Start with a clean worktree.
              </li>
              <li>
                <code>git pull --ff-only origin developer</code> updates the
                local source branch only when Git can fast-forward it.
              </li>
              <li>
                <code>git merge --no-ff --no-edit origin/main</code> brings
                the target branch into <code>developer</code> and records a
                merge commit. If the merge is clean, test and push. If there
                are conflicts, resolve them before continuing.
              </li>
              <li>
                <code>git push origin developer</code> updates the pull
                request’s source branch and lets GitHub recalculate its
                conflict status.
              </li>
            </ul>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <h3 className="font-semibold text-slate-950">
                Example: resolve the metadata add/add conflict
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                In the recent branch sync, both branches had added
                <code> lib/seoMetadata.ts</code>. Compare the versions first;
                the goal is to preserve developer-only content and manually
                carry over main-only SEO corrections.
              </p>
              <div className="mt-4">
                <CommandBlock>{`git status
git diff origin/main origin/developer -- lib/seoMetadata.ts
git show origin/main:lib/seoMetadata.ts
git show origin/developer:lib/seoMetadata.ts`}</CommandBlock>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                After comparing both versions, <code>--ours</code> means the
                checked-out <code>developer</code> version and
                <code> --theirs</code> means incoming <code>main</code>. In
                this particular conflict, the developer file was kept as the
                base and main’s distinct SEO updates were reapplied manually:
              </p>
              <div className="mt-4">
                <CommandBlock>{`git checkout --ours -- lib/seoMetadata.ts
# Manually integrate main-only changes and retain developer-only content
git add -- lib/seoMetadata.ts
git commit -m "Merge origin/main into developer"`}</CommandBlock>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Only use <code>git checkout --ours</code> after reviewing the
                conflict and when you intend to rebuild the final file from
                that side. It replaces the conflicted file contents; it does
                not automatically combine changes. For other conflicts,
                edit and stage each resolved file, then use
                <code> git merge --continue</code>. Use
                <code> git merge --abort</code> to cancel an unfinished merge.
              </p>
            </div>
          </section>

          <section
            aria-labelledby="publish-main-sync-developer"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <h2
              id="publish-main-sync-developer"
              className="text-xl font-semibold text-slate-950 sm:text-2xl"
            >
              3. Push developer to main, then sync main back
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Once the conflict-resolved <code>developer</code> merge commit
              is on origin, promote that commit to <code>main</code>. Then
              fast-forward local <code>developer</code> from
              <code> origin/main</code> and push it so both remote branches
              stay aligned.
            </p>
            <div className="mt-5">
              <CommandBlock>{`git fetch origin
git push origin developer:main

git switch main
git pull --ff-only origin main

git switch developer
git pull --ff-only origin main
git push origin developer`}</CommandBlock>
            </div>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700 marker:text-emerald-800">
              <li>
                <code>git push origin developer:main</code> pushes the
                developer tip to remote <code>main</code>. Git accepts this
                only if it can fast-forward the target; repository branch
                protection may require merging through the pull request
                instead.
              </li>
              <li>
                <code>git pull --ff-only origin main</code>, while on local
                <code> developer</code>, advances it from remote
                <code> main</code> only when a fast-forward is possible.
              </li>
              <li>
                The final <code>git push origin developer</code> publishes
                that updated local branch. If any push is rejected, fetch and
                inspect the new remote state rather than force-pushing.
              </li>
            </ul>
          </section>

          <section
            aria-labelledby="sync-local"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <h2
              id="sync-local"
              className="text-xl font-semibold text-slate-950 sm:text-2xl"
            >
              4. Sync local main and developer with origin
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              This updates each local branch from its matching remote branch.
              It does not merge <code>main</code> and <code>developer</code>{' '}
              into each other.
            </p>
            <div className="mt-5">
              <CommandBlock>{`git fetch origin

git switch main
git pull --ff-only origin main

git switch developer
git pull --ff-only origin developer

git branch -vv`}</CommandBlock>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-700">
              <code>git branch -vv</code> displays each local branch and its
              upstream. <code>--ff-only</code> prevents a pull from silently
              creating a merge commit if local and remote histories diverge.
              Resolve any divergence deliberately instead of forcing the
              branches to match.
            </p>
          </section>

          <section
            aria-labelledby="verify-sync"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <h2
              id="verify-sync"
              className="text-xl font-semibold text-slate-950 sm:text-2xl"
            >
              Verify local and remote branch sync
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              After fetching, these commands compare local and remote-tracking
              commit counts for each branch.
            </p>
            <div className="mt-5">
              <CommandBlock>{`git rev-list --left-right --count main...origin/main
git rev-list --left-right --count developer...origin/developer`}</CommandBlock>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-700">
              Each result shows local-only commits first and remote-only
              commits second. <code>0 0</code> means that local branch matches
              its remote-tracking branch.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
