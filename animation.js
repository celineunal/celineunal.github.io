const about = document.getElementById('about');
const question = document.getElementById('question');

about.addEventListener('click', () => question.showModal());
question.querySelector('button').addEventListener('click', () => question.close());
