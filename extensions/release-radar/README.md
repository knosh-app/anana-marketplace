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
2. In the review, choose where Release Radar can create pages. Select one page and turn on **Include subpages**. Release Radar can only save pages under it and set reminders on those pages.
3. Optional: change the **Repository** preference. The default is `oven-sh/bun`.

You can browse releases without sharing a page. To save a page, choose a page that you shared with Release Radar.

## Open Release Radar

- Search for **Release radar** in the command palette.
- Open it from **Installed**. It opens in a peek. You can move it to the right panel, then open it as a full page.

If you open Release Radar from a page you shared with it, **Save under** uses that page. Otherwise choose a page in the form. A full page view does not keep the page you opened it from.

## Problems

- **Choose a GitHub repository**: set the Repository preference to `owner/name`.
- **Could not load releases**: check that the repository is public. GitHub allows 60 unauthenticated requests per hour per IP address, and requests from a shared Anana server count together. Wait, then select **Try again**.
- **Release Radar can't create pages there**: choose a page you shared with Release Radar, or change its access in **Marketplace**. Your form entries stay in place.
- **Release Radar can't set reminders on this page**: the page must be inside a page you shared with **Include subpages** turned on.

Release Radar reads public data from `api.github.com`. It needs no GitHub account or token.
