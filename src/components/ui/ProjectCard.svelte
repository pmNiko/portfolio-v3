<script lang="ts">
  import { Github, ExternalLink } from 'lucide-svelte';
  import type { Project } from '../../data/projects';

  interface Props {
    project: Project;
    codeLabel: string;
    demoLabel: string;
    privateRepoLabel: string;
    description: string;
  }

  let { project, codeLabel, demoLabel, privateRepoLabel, description }: Props = $props();

  const base = import.meta.env.BASE_URL;
</script>

<article
  class="group relative flex flex-col h-full p-6 rounded-2xl
    border border-[rgb(var(--border))] bg-[rgb(var(--bg-card))]
    hover:border-[rgb(var(--accent))]/50 hover:-translate-y-1
    hover:shadow-xl hover:shadow-[rgb(var(--accent))]/5
    dark:hover:shadow-[rgb(var(--accent))]/10
    transition-all duration-300"
>
  <!-- Accent line on hover -->
  <div
    class="absolute top-0 left-6 right-6 h-px rounded-full
      bg-gradient-to-r from-transparent via-[rgb(var(--accent))]/60 to-transparent
      opacity-0 group-hover:opacity-100 transition-opacity duration-300"
  ></div>

  <!-- Header -->
  <div class="flex items-center gap-3 mb-4">
    <div
      class="w-12 h-12 rounded-xl overflow-hidden bg-[rgb(var(--bg-secondary))]
        border border-[rgb(var(--border))] flex items-center justify-center flex-shrink-0"
    >
      <img
        src="{base}{project.icon}"
        alt="Icon of {project.title}"
        class="w-10 h-10 object-contain"
        loading="lazy"
        onerror={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
      />
    </div>
    <div>
      <h3 class="text-lg font-bold text-[rgb(var(--text-primary))] leading-tight">
        {project.title}
      </h3>
      <time
        class="text-xs text-[rgb(var(--text-muted))] font-mono"
        datetime={project.date}
      >
        {project.date}
      </time>
    </div>
  </div>

  <!-- Description -->
  <p class="text-sm leading-relaxed text-[rgb(var(--text-secondary))] flex-grow mb-5">
    {description}
  </p>

  <!-- Tech tags -->
  <div class="flex flex-wrap gap-1.5 mb-5">
    {#each project.tech as tech}
      <span
        class="text-xs px-2.5 py-1 rounded-full font-medium
          bg-[rgb(var(--bg-secondary))] text-[rgb(var(--text-secondary))]
          border border-[rgb(var(--border))]"
      >
        {tech}
      </span>
    {/each}
  </div>

  <!-- Links -->
  <div class="flex items-center gap-4 pt-4 border-t border-[rgb(var(--border))] mt-auto">
    {#if project.github === null}
      <span
        class="inline-flex items-center gap-1.5 text-sm text-[rgb(var(--text-muted))]
          cursor-default select-none"
        aria-label="Repositorio privado"
      >
        <Github size={16} />
        {privateRepoLabel}
      </span>
    {:else}
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 text-sm text-[rgb(var(--text-secondary))]
          hover:text-[rgb(var(--accent))] transition-colors duration-200"
        aria-label="Ver código de {project.title}"
      >
        <Github size={16} />
        {codeLabel}
      </a>
    {/if}

    {#if project.github2}
      <a
        href={project.github2}
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 text-sm text-[rgb(var(--text-secondary))]
          hover:text-[rgb(var(--accent))] transition-colors duration-200"
        aria-label="Ver código 2 de {project.title}"
      >
        <Github size={16} />
        {codeLabel} 2
      </a>
    {:else if project.demo}
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 text-sm text-[rgb(var(--text-secondary))]
          hover:text-[rgb(var(--accent))] transition-colors duration-200"
        aria-label="Ver demo de {project.title}"
      >
        <ExternalLink size={16} />
        {demoLabel}
      </a>
    {/if}
  </div>
</article>
