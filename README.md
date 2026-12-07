# Quiz Maker
A tool that allows you to create and take quizzes (it grades the quizzes you take)! Made with Next.js and VS Code.

# How to Run
Open up https://madelyngh.github.io/QuizMaker/ in your browser.

# How to Use
## Creating a Quiz
1. On the Home screen, click "+ New Quiz"
2. Name your quiz
3. To add a new question, hover over the "+ Question" rectangle and select either "Multiple Choice" or "True/False"
4. When you're done, click "Save Quiz"
   
## Editing a Quiz
On the Home Screen, click "Edit Quiz" for the quiz you want to edit.

## Taking a Quiz
On the Home Screen, click "Take Quiz" for the quiz you want to take. After you fill it out, you will receive a percentage score, as well as a list of your past scores (stored in localStorage).

## Deleting a Quiz
On the Home Screen, click the wastebasket emoji for the quiz you want to delete.

## Other Notes
- There is a limit of 100 quizzes (but I doubt you'll need that many anyway, lol).
- Each question must have exactly one correct answer (which you can select via a radio button on the quiz editing page). When taking the quiz, you can also only select one answer.
- Correctness of a question is based on the INDEX of the answer you selected matching the INDEX of the correct answer. Ie. even if you have two multiple choice options that say the same thing, only the exact option you selected as the correct answer will be counted as correct.

# A Screenshot of the Tool
<img width="1470" height="835" alt="Screenshot 2026-12-06 at 8 08 36 PM" src="https://github.com/user-attachments/assets/d9058830-bdbd-4bb1-bf5a-6967ac659ebe" />
