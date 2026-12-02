const words = [
    {id: 1, pl: 'witaj', en: 'hello'},
    {id: 2, pl: 'świat', en: 'world'},
    {id: 3, pl: 'wolumen', en: 'volume'}
];

const list = document.getElementById('list');

function renderList() {
    list.replaceChildren();

    words.forEach(word => {
        const li = document.createElement('li');
        li.textContent = `${word.pl} - ${word.en}`;
        list.appendChild(li);
    })
}

renderList();