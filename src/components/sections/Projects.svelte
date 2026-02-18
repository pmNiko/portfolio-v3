<script lang="ts">
  import { onMount } from 'svelte';
  import { t } from '../../stores/language';
  import { projects } from '../../data/projects';
  import ProjectCard from '../ui/ProjectCard.svelte';

  let sectionRef: HTMLElement;
  let visible = $state(false);

  onMount(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible = true;
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(sectionRef);
    return () => observer.disconnect();
  });

  function getDescription(project: typeof projects[0]): string {
    return $t?.projects?.items?.[project.i18nKey]?.description ?? '';
  }
</script>

<section
  bind:this={sectionRef}
  id="projects"
  class="section-padding bg-[rgb(var(--bg-secondary))]"
>
  <div class="max-w-6xl mx-auto">
    <!-- Header -->
    <div
      class="mb-12 transition-all duration-600
        {visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}"
    >
      <h2 class="text-4xl font-bold text-[rgb(var(--text-primary))] mb-3">
        {$t?.projects?.title ?? 'Proyectos destacados'}
      </h2>
      <p class="text-[rgb(var(--text-secondary))]">
        {$t?.projects?.subtitle ?? ''}
      </p>
    </div>

    <!-- Projects grid -->
    <div
      class="grid md:grid-cols-2 gap-5 stagger-children {visible ? 'visible' : ''}"
    >
      {#each projects as project}
        <ProjectCard
          {project}
          codeLabel={$t?.projects?.code ?? 'Código'}
          demoLabel={$t?.projects?.demo ?? 'Demo'}
          privateRepoLabel={$t?.projects?.privateRepo ?? 'Privado'}
          description={getDescription(project)}
        />
      {/each}
    </div>
  </div>
</section>
