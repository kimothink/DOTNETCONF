const grid = document.querySelector('#speaker-grid');
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}
window.conferenceSpeakers.filter(speaker => !speaker.hidden).forEach((speaker, index) => {
  const card = element('article', speaker.name ? 'speaker-card' : 'speaker-card upcoming');
  if (!speaker.name) {
    card.append(element('span', 'slot-number', String(index + 1).padStart(2, '0')), element('span', 'upcoming-symbol', '＋'), element('h3', '', '다음 이야기를 준비 중입니다'), element('p', '', '발표자 · 세션 추후 공개'));
  } else {
    const top = element('div', 'speaker-top');
    if (speaker.image) { const img = element('img', 'speaker-photo'); img.src = speaker.image; img.alt = `${speaker.name} 발표자`; img.loading = 'lazy'; if (speaker.imagePosition) img.style.objectPosition = speaker.imagePosition; top.append(img); }
    const identity = element('div'); identity.append(element('span', 'eyebrow', `SPEAKER ${String(index + 1).padStart(2, '0')}`), element('h3', '', speaker.name)); top.append(identity);
    const tags = element('div', 'tags'); speaker.tags.forEach(tag => tags.append(element('span', '', tag)));
    card.append(top, tags, element('h4', '', speaker.title), element('p', 'session-description', speaker.description));
    for (const [key, label] of [['slides', speaker.slidesDownload ? '발표자료 다운로드 (PPTX)' : '발표자료'], ['sourceCode', '발표 소스코드']]) {
      if (speaker[key]) {
        const link = element('a', 'session-link', label + (speaker.slidesDownload && key === 'slides' ? ' ↓' : ' ↗'));
        link.href = speaker[key];
        if (key === 'slides' && speaker.slidesDownload) {
          link.download = '';
        } else {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
        card.append(link);
      }
    }
    if (speaker.url) { const link = element('a', 'session-link', '발표 관련 프로젝트 ↗'); link.href = speaker.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; card.append(link); }
    if (speaker.homepage) { const link = element('a', 'session-link', `개인 홈페이지 · ${new URL(speaker.homepage).hostname} ↗`); link.href = speaker.homepage; link.target = '_blank'; link.rel = 'noopener noreferrer'; card.append(link); }
    for (const [key, label] of [['linkedin', '링크드인'], ['blog', '블로그']]) { if (speaker[key]) { const link = element('a', 'session-link', `${label} ↗`); link.href = speaker[key]; link.target = '_blank'; link.rel = 'noopener noreferrer'; card.append(link); } }
  }
  grid.append(card);
});
