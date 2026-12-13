// No dev o CSS chega pelo JS: a página só aparece (e as transições só ligam) depois dele.
const raiz = document.documentElement;
raiz.classList.add('com-estilo');
void document.body.offsetHeight;
raiz.classList.add('assentou');
