Audit all deliverables in the Petrobras workspace for completeness and consistency.

1. List all files in `output/md/` and verify:
   - Naming convention: `NN_Title_vX.Y.Z_YYYY-MM-DD.md`
   - YAML frontmatter with: title, description, author, date, version, status, tags, client
   - No duplicate numbering (older versions should be in archive/)
   - Change Log present
   - References section present
   - No TODO/TBD/placeholder text

2. Check markdown-first compliance:
   - Every DOCX in `output/docx/` has a corresponding MD in `output/md/`
   - Every PDF in `output/pdf/` has a corresponding MD
   - Dates match between MD source and binary outputs

3. Check archive integrity:
   - Old versions properly archived in `output/md/archive/`
   - No duplicate versions in active directory

4. Report findings as a table with: File | Issue | Severity
