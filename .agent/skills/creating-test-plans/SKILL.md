---
name: creating-test-plans
description: Creating comprehensive Test Plan document based on the user's requirements and a custom template. Use when the user asks for a "test plan", "test strategy", or "QA plan".
---
# Test Plan Creator Portal Skill

## When to use this skill
- When the user asks for a tool or portal to generate a Test Plan.
- When the user requests a "test strategy" or "QA plan" generator.
- When the user mentions uploading a BRD, PRD, or SRS document.

## Workflow
1.  **Portal Initialization**: 
    -   Create a simple web-based interface (HTML/JS) where users can upload their requirements document (BRD/PRD/SRS).
    -   Provide an input field for the Project Name.
    -   Provide a "Generate Test Plan" button.

2.  **Document Upload Handling**:
    -   When a file is uploaded, parse its content.
    -   Use the `read_resource` or `read_file` tools to extract the text from the uploaded document.

3.  **Requirement Analysis**:
    -   Analyze the uploaded document's content.
    -   Identify Scope, Functional Requirements, and Non-Functional Requirements.

4.  **Template Retrieval**:
    -   Read the standard template from `resources/test_plan_template.md`.

5.  **Drafting**:
    -   Populate the template dynamically based on the parsed document content.
    -   **Introduction**: Extract purpose/scope from the BRD.
    -   **Strategy**: Recommend strategy based on keywords (e.g., if "API" is found, include API testing).
    -   **Risks**: Infer risks based on complexity or missing sections in the BRD.

6.  **Presentation/Download**:
    -   Display the generated Test Plan in the portal.
    -   Provide a "Download Markdown" or "Download PDF" button.

7.  **Verification**:
    -   **Completeness Check**: Ensure every section has content (no placeholders like "[Insert Here]").
    -   **Consistency Check**: Ensure the Test Strategy aligns with the Scope (e.g., if mobile is out of scope, don't mention Appium in tools).

8.  **Review Checklist**:
    -   [ ] Does the plan cover all "In-Scope" items from the input document?
    -   [ ] Are Entry/Exit criteria realizable?
    -   [ ] Is the resource/hardware list feasible?
    -   [ ] Are risks clearly mitigated?
    -   [ ] Is the schedule realistic?

9.  **Presentation**:
    -   Present the final plan to the user for sign-off.

## Instructions
-   **No Hallucination**: Only use information present in the uploaded document. If information is missing (e.g., environment URL), use a placeholder like `[To Be Defined in Project Kickoff]`.
-   **Tone**: Professional QA terminology.
-   **Security**: Ensure uploaded files are handled locally and not sent to external servers unnecessarily.
-   **Specificity**: Avoid generic placeholders. Use the actual project name and specific terminologies.
-   **Completeness**: Do not skip sections from the template unless explicitly instructed.

## Resources
-   `resources/test_plan_template.md`: The default structure for the test plan.
