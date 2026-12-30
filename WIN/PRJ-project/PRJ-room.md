# WIN project

## Accepts

The project record shared by every tool, its browser storage, and the web page
made from it.

## Rejects

Window layout and tool controls.

## Present

[PRJ-store.js](PRJ-store.js) keeps projects under `spqr.projects.v1` and tells
each tool when the project changes, including changes from another tab.
Stored and opened files pass through one cleaning step; unknown blocks and
fields are dropped.

[PRJ-page.js](PRJ-page.js) turns blocks into one self-contained HTML file. Text
is escaped, only web and mail links are kept, and the page allows no scripts.

[PRJ-work.js](PRJ-work.js) names the places a task can be and checks the page for
missing headings, text, addresses, pictures and descriptions.

## Limits

Projects live in one browser, which usually allows about 5 MB. Pictures are
reduced to 1400 pixels first. A failed save shows a message. Save project file
in Tabularium is the backup.
