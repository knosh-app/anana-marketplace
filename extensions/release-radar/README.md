# Release Radar

See the latest releases of a public GitHub repository in Anana. Save a release as a page, add a personal note, and set a reminder.

## What you can do

- See the 10 most recent published releases. Release Radar does not show the full release history.
- Search releases, and show all releases or stable releases only. Anana remembers your choice.
- Open a release to read its notes. Copy its link or open it on GitHub.
- Select **Save to Anana** to create a tracking page. The page contains the repository, tag, date, channel, a link to the release notes on GitHub and your note. It does not copy the full release notes.
- After you save a page, select **Remind me** to get a reminder about that page at 09:00 on a date you choose.

Release Radar loads releases when you open it. It does not check for new releases in the background. Select **Refresh** to load them again.

## Install

1. In Anana, open **Marketplace** and install **Release Radar**.
2. Optional: change the **Repository** preference. The default is `oven-sh/bun`.

Version `2.0.0` requires AnanaScript 2 and Scene catalogue `^2.0.0` with protocol `1`. Installation does not ask you to select document or teamspace scopes.

## Open Release Radar

- Search for **Release radar** in the command palette.
- Open it from **Installed**. It opens in a peek. You can move it to the right panel, then open it as a full page.

Open a document before launching Release Radar to use it as **Save under**. Anana authorizes that page and its subpages for the extension's declared actions, subject to your current access. Saved child pages support the reminder flow under that scope.

You can also open Release Radar without an open document and browse releases. When saving, choose **Save under** in the form. Your document-picker choice authorizes the selected page and its subpages. You can choose a different parent when a launch page is already available.

## Problems

- **Choose a GitHub repository**: set the Repository preference to `owner/name`.
- **Could not load releases**: check that the repository is public. GitHub allows 60 unauthenticated requests per hour per IP address, and requests from a shared Anana server count together. Wait, then select **Try again**.
- **Release Radar can't create pages there**: choose a page where you can create subpages. Your form entries stay in place.
- **Release Radar can't set reminders on this page**: check that you still have access to the saved page, then try again. A successful save remains available when a reminder fails.

Release Radar reads public data from `api.github.com`. It needs no GitHub account or token.

## Source

- `main.ana` keeps the four Scenes: `ReleaseRadar`, `ReleaseDetail`, `SaveRelease` and `RemindRelease`. The saved `show` filter name is unchanged.
- `lib/release-helpers.ana` exports `ReleaseHelpers` with `valid_repository`, `clip`, `label` and `clip_notes`. These are the existing repository-validation and text-formatting helpers.
- `manifest.json` declares the same canonical host and UI capabilities as before.

The entry imports the helper with `let helpers = @import('./lib/release-helpers.ana')` and calls it directly, for example `helpers.clip(release.tag)`. The helper's `std.regex.replace` import is private to that file. Host actions, context, native types and UI tags are explicit imports from `core`; HTTP fetching and regular expressions come from `std`.

The bundle uses schema `2` and includes both `.ana` files as inert source text. The builder does not inject globals or combine the files.
