(() => {
  const root = document.querySelector('#notes');
  const query = root.querySelector('input[type=search]');
  const topic = root.querySelector('select');
  const empty = root.querySelector('#empty');
  const count = root.querySelector('.count');
  const groups = [...root.querySelectorAll('.topic')];
  const normalize = value => value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const notes = [...root.querySelectorAll('.note')].map(node => ({
    node, topics: node.dataset.topics.split(' '),
    text: normalize(node.textContent + ' ' + node.dataset.keywords)
  }));
  function filter() {
    const words = normalize(query.value).split(' ');
    let total = 0;
    for (const {node, topics, text} of notes) {
      node.hidden = Boolean(topic.value && !topics.includes(topic.value)) || !words.every(word => text.includes(word));
      if (!node.hidden) total++;
    }
    groups.forEach(group => group.hidden = !group.querySelector('.note:not([hidden])'));
    count.textContent = '(' + total + ')';
    empty.hidden = total !== 0;
  }
  query.addEventListener('input', filter);
  topic.addEventListener('change', filter);
  empty.querySelector('button').addEventListener('click', () => {
    query.value = topic.value = '';
    filter();
    query.focus();
  });
  filter();
})();
