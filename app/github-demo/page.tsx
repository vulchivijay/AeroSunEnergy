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
            aria-labelledby="developer-to-main"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <h2
              id="developer-to-main"
              className="text-xl font-semibold text-slate-950 sm:text-2xl"
            >
              2. Merge developer into main and push main
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Fetch the latest remote references, update local <code>main</code>
              with a fast-forward only, then merge the remote
              <code> developer</code> branch into it.
            </p>
            <div className="mt-5">
              <CommandBlock>{`git fetch origin
git switch main
git pull --ff-only origin main
git merge --no-ff --no-edit origin/developer
# Run the relevant tests
git push origin main`}</CommandBlock>
            </div>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700 marker:text-emerald-800">
              <li>
                <code>git fetch origin</code> updates remote-tracking
                references without changing your working files.
              </li>
              <li>
                <code>git switch main</code> selects the local
                <code> main</code> branch. Make sure your worktree is clean
                before switching.
              </li>
              <li>
                <code>git pull --ff-only origin main</code> updates local
                <code> main</code> only when Git can fast-forward it. It stops
                rather than creating an unexpected merge.
              </li>
              <li>
                <code>git merge --no-ff --no-edit origin/developer</code>{' '}
                merges the remote <code>developer</code> changes into
                <code> main</code> and records a merge commit.
              </li>
              <li>
                Run the project’s tests before <code>git push origin main</code>
                publishes the merge to GitHub.
              </li>
            </ul>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <h3 className="font-semibold text-slate-950">
                If the merge has conflicts
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Edit each conflicted file and combine the intended changes
                from both branches. Then stage the resolved files and continue
                the merge:
              </p>
              <div className="mt-4">
                <CommandBlock>{`git status
git add -- path/to/resolved-file
git merge --continue`}</CommandBlock>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                To abandon an unfinished merge and return to the pre-merge
                state, run <code>git merge --abort</code>. Do not choose
                <code> --ours</code> or <code>--theirs</code> blindly; either
                can discard changes you meant to keep.
              </p>
            </div>
          </section>

          <section
            aria-labelledby="main-to-developer"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <h2
              id="main-to-developer"
              className="text-xl font-semibold text-slate-950 sm:text-2xl"
            >
              3. Merge main back into developer
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              After the merge to <code>main</code> is pushed, update local
              <code> developer</code> and fast-forward it to the resulting
              remote <code>main</code> commit.
            </p>
            <div className="mt-5">
              <CommandBlock>{`git fetch origin
git switch developer
git pull --ff-only origin developer
git merge --ff-only origin/main
git push origin developer`}</CommandBlock>
            </div>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700 marker:text-emerald-800">
              <li>
                The first three commands refresh remote references and ensure
                local <code>developer</code> is current before merging.
              </li>
              <li>
                <code>git merge --ff-only origin/main</code> advances
                <code> developer</code> to <code>main</code> only if the
                resulting history allows a fast-forward. This avoids creating
                an unnecessary second merge commit.
              </li>
              <li>
                <code>git push origin developer</code> updates the remote
                <code> developer</code> branch.
              </li>
              <li>
                If fast-forward is refused because both branches gained
                unique commits, stop and inspect the history. Use a regular
                merge only after reviewing and resolving the divergence.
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
