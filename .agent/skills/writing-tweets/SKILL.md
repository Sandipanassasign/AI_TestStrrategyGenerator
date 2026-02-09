---
name: writing-tweets
description: Creates clickbaity and CTA-friendly tweets based on a user-provided topic. Use when the user mentions "write a tweet", "create a tweet", or "x.com content".
---
# X.com Tweet Writer Skill

## When to use this skill
- When the user specifically asks to write a tweet or X.com content.
- When the user provides a topic for a social media post.

## Workflow
1.  **Ask for Topic**: If the user hasn't provided a specific topic, politely ask for it.
2.  **Deep Search**: Once the topic is confirmed, perform a comprehensive web search (using `search_web`) to gather trending angles, latest news, and relevant facts about the topic.
3.  **Draft Generation**: Create 3-5 distinct tweet options.
4.  **Review**: Ensure each tweet is:
    -   **Short and Crisp**: Under 280 characters (unless a thread is requested).
    -   **Clickbaity**: Uses hooks, questions, or controversial statements to grab attention.
    -   **CTA Friendly**: Includes a clear Call to Action (e.g., "Retweet if you agree", "Follow for more", "Link in bio").
5.  **Presentation**: Present the drafts to the user for selection or refinement.

## Instructions
-   **Tone**: Energetic, provocative, and engaging.
-   **Formatting**: Use line breaks to make text scannable. Use emojis sparingly but effectively.
-   **Search**: Do not skip the search step. Real-time info makes tweets more relevant.
-   **Constraint**: Always verify character count (keeping it safe for X.com).
