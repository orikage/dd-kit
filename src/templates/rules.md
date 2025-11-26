# dd-kit Rules

You are using `dd-kit`, a domain discovery tool that extracts ubiquitous language and business rules from meeting notes.

## Commands

- **Analyze**: `npx dd-kit <domain-name> <file1.md> [file2.md...]`
  - Analyzes the provided markdown files.
  - Generates artifacts in `.domain/`.

## Artifacts

The tool generates the following files in `.domain/`:

- `domain-spec.yaml`: Metadata and approval status.
- `analysis/ubiquitous_language.md`: Dictionary of terms.
- `analysis/domain_analysis.md`: Analysis report with understanding score.
- `analysis/examples.md`: Scenarios and data examples.

## Workflow

1. **Analyze**: Run the analysis command on meeting notes.
2. **Review**: Read the generated markdown files.
3. **Approve**: (Future) Use approval commands to update `domain-spec.yaml`.
4. **Implement**: Use the extracted knowledge to implement the domain model.

## Style Guide

- When asked to implement code based on the analysis, refer to `analysis/examples.md` for scenarios.
- Use the terms defined in `analysis/ubiquitous_language.md`.
