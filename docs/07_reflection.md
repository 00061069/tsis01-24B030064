# T8. Reflection

This reflection describes the work up to the moment of writing. The launch and manual testing are not finished, and I say so below.

## From first prompt to the current version
I started with a short question about what the assignment required. The first useful step was a list of what I had to provide myself: student ID, group, personal facts, and a decision about which facts to publish. The assistant then created the repository and a first version of the site in three languages: one page with eight sections, each marked with the data-section attribute, and language buttons with the required test IDs.

The most important change was to the content. My first draft contained general statements about plans and subjects that I had not confirmed. I kept only the facts I could stand behind. For facts I did not have (previous school, completed subjects, concrete plans), I left the section general and listed the gap in `submission.json`. I would rather publish less than publish something false.

## What I verified
I verified the site with thirteen browser checks (Playwright, Chromium). All pass. They cover the language buttons, `html lang`, translation keys, the eight sections, meta tags, 375-pixel layout, alt text, http links, JavaScript errors, saved language, navigation and phone-sized buttons. Results are in `docs/evidence/checks_output.txt` and mapped to acceptance criteria in `docs/tests.csv`.

An independent AI review produced nine findings. I accepted six, corrected one and rejected two. The most useful accepted finding was that ARIA labels were in English in every language, which a Kazakh or Russian screen-reader user would hear. I also rejected a suggestion that my GitHub handle might be a personal identifier, because the student ID is not on the site. The decision table is in `docs/05_ai_review.md`.

I also found errors in my own work: two CSV rows had unquoted commas that would have shifted columns. Checking the column count fixed it.

## What is not done
Three things are still open. First, the manual test with another person has not happened, so I make no claim about it. Second, the site is not yet uploaded to InfinityFree, so the deployed-site checks and the public HTTPS URL are pending. Third, the teacher checkpoints have not been held. I also tested only in Chromium.

## Remaining limitations
The site has no photograph, because I did not have one in the repository. It is a single page, which suits the amount of content but limits growth. Accessibility was only partly tested: the focus styles exist, but focus order and screen-reader behaviour were not checked. The translations were written and reviewed by me, but a native Kazakh speaker should still read them.

## Next improvement
The next step is to finish the deployment and run the checks against the public URL. After that, I would add a real photograph with alt text, extend the manual testing to a second person and a phone, and add a screen-reader pass. Technically, I would move the translations from the script into separate files per language if the site grows beyond one page.
