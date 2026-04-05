---
description: "Process a Teams meeting transcription (.vtt) into a structured meeting summary with decisions, action items, and key points. USE FOR: process transcription, summarize meeting, parse vtt, meeting notes from recording, extract action items from meeting, transcription summary."
agent: "Meeting Analyst"
---

# Process Meeting Transcription

Parse a Teams .vtt transcription file and generate a structured meeting summary.

## Input

**Transcription file path:** {{vtt_file_path}}
**Client name:** {{client_name}}
**Project name:** {{project_name}}
**Meeting title:** {{meeting_title}}
**Author:** {{author_name}}

## Instructions

1. Read the `.vtt` file from `context/transcriptions/`
2. Identify all speakers from the `<v Speaker>` tags
3. Extract topics discussed, grouping by conversation theme
4. Identify decisions made (look for: "let's go with", "we decided", "agreed", "will do")
5. Extract action items (look for: "I'll", "you should", "next step", "by Friday", "deadline")
6. Capture open questions (look for: "we need to figure out", "TBD", "not sure", "?")
7. Generate a structured summary using the template at `context/journal/TEMPLATE_meeting.md`
8. Save the output to `context/journal/YYYY-MM-DD_{{meeting_title}}.md`
9. If any new decisions, project updates, or stakeholder changes were discussed, suggest updates to `context/CLIENT.md`

## Output

A complete meeting summary markdown file saved to `context/journal/` with:
- YAML frontmatter (title, author, date, version)
- Metadata table (date, time, attendees, transcription link)
- Executive summary (2-3 sentences)
- Agenda items with discussion and outcomes
- Key decisions table with owners and deadlines
- Action items table with owners, due dates, and status
- Open questions list
- All content in English
