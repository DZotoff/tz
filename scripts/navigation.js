const toggleOpenMenu = () => {
	const header = document.querySelector('.mobile-header');
	if (!header) return;
	header.classList.add('open');
}

const toggleCloseMenu = () => {
	const header = document.querySelector('.mobile-header');
	if (!header) return;
	header.classList.remove('open');
}