const about = document.getElementById('about');
const question = document.getElementById('question');

about.addEventListener('click', (event) => {
    // WebKit can show keyboard focus on the full-screen button even after a tap.
    question.classList.toggle('keyboard-open', event.detail === 0);
    question.showModal();
});
question.querySelector('button').addEventListener('click', () => question.close());
