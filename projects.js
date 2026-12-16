const projectAssetBase = new URL('.', document.currentScript.src);
class ProjectGallery extends HTMLElement {
 connectedCallback() {
  this.filtered = portfolioProjects;
  this.innerHTML = '<div class="project-track" role="list" aria-label="Projets"></div>';
  this.track = this.querySelector('.project-track');
  document.querySelectorAll('.project-filters button').forEach(button => {
   button.addEventListener('click', () => {
    this.filtered = portfolioProjects.filter(project => button.dataset.filter === 'Tous' || (project.categories || [project.category]).includes(button.dataset.filter));
    document.querySelectorAll('.project-filters button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    this.render();
   });
  });
  this.closest('#projets')?.classList.add('is-entered');
  this.render();
 }
 render() {
  this.track.innerHTML = this.filtered.map(project => {
   const destination = project.sourceVisibility === 'private' ? project.linkedinPostUrl : project.github;
   const href = escapeSkill(destination);
   return `<article class="project-feature" role="listitem" aria-label="${escapeSkill(project.name)}">
    <a class="project-capture" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${escapeSkill(project.name)}">
     <img src="${new URL(project.image,projectAssetBase).href}" alt="Couverture du projet ${escapeSkill(project.name)}" width="1672" height="941" loading="lazy" decoding="async">
    </a>
    <div class="project-details">
     <div class="project-name"><h3><a href="${href}" target="_blank" rel="noopener noreferrer">${escapeSkill(project.name)}</a></h3><span>${escapeSkill((project.categories || [project.category]).join(' · '))}</span></div>
     <p>${escapeSkill(project.description)}</p>
     <ul class="project-technologies">${project.technologies.map(name => `<li><span>${skillVisual(name === 'Next.js 14' ? 'Next.js' : name,'code')}</span>${escapeSkill(name)}</li>`).join('')}</ul>
     <div class="project-actions">${project.sourceVisibility === 'private' ? '<span class="project-source-private">Code source privé</span>' : `<a class="project-github" href="${escapeSkill(project.github)}" target="_blank" rel="noopener noreferrer">${icon('github')} GitHub</a>`}
      ${project.linkedinPostUrl ? `<a href="${escapeSkill(project.linkedinPostUrl)}" target="_blank" rel="noopener noreferrer">Voir la démo</a>` : ''}
     </div>
    </div>
   </article>`;
  }).join('');
 }
}
customElements.define('project-carousel', ProjectGallery);
