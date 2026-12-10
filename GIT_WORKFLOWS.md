# Git Workflow Commands

## Commit local changes and push

Stage only the files you intend to commit, inspect the staged diff, then push
the current branch to its matching branch on GitHub.

```sh
git status --short --branch
git add -- path/to/file
git diff --cached --check
git diff --cached
git commit -m "Describe the change"
git push -u origin HEAD
```

`git add -- path/to/file` stages a specific file. Repeat it for each intended
file and avoid staging unrelated changes. `git diff --cached --check` checks
for whitespace errors, while `git diff --cached` lets you review exactly what
will be committed. The first push sets the upstream; later pushes can use
`git push`.

## Resolve pull request conflicts

When a pull request from `developer` to `main` reports conflicts, merge the
latest `origin/main` into the local PR branch. Start with a clean worktree.

```sh
git fetch origin
git switch developer
git pull --ff-only origin developer
git merge --no-ff --no-edit origin/main
# Resolve conflicts if Git stops, then run tests
git push origin developer
```

`git fetch origin` refreshes the remote-tracking branches without changing
working files. `git pull --ff-only origin developer` updates the local source
branch only when Git can fast-forward it. The merge brings `main` into
`developer`; resolve any conflicts, test the result, and push the source branch
to update the pull request.

To inspect both versions of a conflicted file:

```sh
git status
git diff origin/main origin/developer -- path/to/file
git show origin/main:path/to/file
git show origin/developer:path/to/file
```

During a merge, `--ours` refers to the checked-out branch and `--theirs` to the
incoming branch. Only use `git checkout --ours -- path/to/file` or
`git checkout --theirs -- path/to/file` after reviewing the conflict and when
you intend to replace that file with one side's version; these commands do not
combine changes. Otherwise, edit the file to resolve the conflict, then run:

```sh
git add -- path/to/file
git merge --continue
```

Use `git merge --abort` to cancel an unfinished merge.

## Promote developer to main and sync back

Once the conflict-resolved merge commit is on the remote, this pushes the
`developer` tip to `main`, then fast-forwards local `developer` from `main`.
Use your repository's required pull request and branch-protection process
instead if direct pushes to `main` are not allowed.

```sh
git fetch origin
git push origin developer:main

git switch main
git pull --ff-only origin main

git switch developerd
git pull --ff-only origin main
git push origin developer
```

If a push is rejected, fetch and inspect the new remote state rather than
force-pushing.

## Sync local branches with origin

This updates each local branch from its matching remote branch. It does not
merge `main` and `developer` into each other.

```sh
git fetch origin

git switch main
git pull --ff-only origin main

git switch developer
git pull --ff-only origin developer

git branch -vv
```

`git branch -vv` displays each local branch and its upstream.
`--ff-only` prevents a pull from silently creating a merge commit if local and
remote histories diverge. Resolve divergence deliberately instead of forcing
the branches to match.

## Verify local and remote branch sync

After fetching, compare local and remote-tracking commit counts:

```sh
git rev-list --left-right --count main...origin/main
git rev-list --left-right --count developer...origin/developer
```

Each result shows local-only commits first and remote-only commits second.
`0 0` means that the local branch matches its remote-tracking branch.
