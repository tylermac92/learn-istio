// Reusable multiple-choice quiz. Markup:
// <div class="quiz" data-answer="b" data-why="Explanation shown after answering.">
//   <p class="q">Question?</p>
//   <button data-k="a">…</button> <button data-k="b">…</button>
// </div>
// Wrong picks get struck out and the learner can try again; the explanation appears once they find the right answer.
document.querySelectorAll('.quiz').forEach((quiz) => {
  const fb = quiz.appendChild(document.createElement('p'));
  fb.className = 'fb';
  fb.setAttribute('aria-live', 'polite');
  quiz.querySelectorAll('button').forEach((btn) => {
    btn.type = 'button';
    btn.addEventListener('click', () => {
      if (btn.dataset.k === quiz.dataset.answer) {
        btn.classList.add('right');
        quiz.querySelectorAll('button').forEach((b) => (b.disabled = true));
        fb.className = 'fb right';
        fb.textContent = '✓ ' + (quiz.dataset.why || 'Correct.');
      } else {
        btn.classList.add('wrong');
        btn.disabled = true;
        fb.className = 'fb wrong';
        fb.textContent = '✗ Not quite. Think again before picking another.';
      }
    });
  });
});
