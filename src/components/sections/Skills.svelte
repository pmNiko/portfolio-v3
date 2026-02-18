<script lang="ts">
  import { onMount } from 'svelte';
  import { Code2, Server, Database, Cloud, Smartphone, GitBranch, Zap, Terminal, ShieldCheck, CreditCard, Network, Cpu } from 'lucide-svelte';
  import { t } from '../../stores/language';
  import { skills } from '../../data/skills';
  import type { ComponentType } from 'svelte';

  const iconMap: Record<string, ComponentType> = {
    Code2, Server, Database, Cloud, Smartphone, GitBranch, Zap,
    Terminal, ShieldCheck, CreditCard, Network, Cpu,
  };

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
      { threshold: 0.15 }
    );
    observer.observe(sectionRef);
    return () => observer.disconnect();
  });
</script>

<section
  bind:this={sectionRef}
  id="skills"
  class="section-padding bg-[rgb(var(--bg-secondary))]"
>
  <div class="max-w-6xl mx-auto">
    <!-- Header -->
    <div
      class="mb-12 transition-all duration-600
        {visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}"
    >
      <h2 class="text-4xl font-bold text-[rgb(var(--text-primary))] mb-3">
        {$t?.skills?.title ?? 'Habilidades'}
      </h2>
      <p class="text-[rgb(var(--text-secondary))]">
        {$t?.skills?.subtitle ?? ''}
      </p>
    </div>

    <!-- Skills grid -->
    <div
      class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 stagger-children
        {visible ? 'visible' : ''}"
    >
      {#each skills as skill}
        {@const Icon = iconMap[skill.icon]}
        <div
          class="group relative flex items-center gap-3 p-4 rounded-xl
            border border-[rgb(var(--border))] bg-[rgb(var(--bg-card))]
            hover:border-[rgb(var(--accent))] hover:shadow-lg
            hover:shadow-[rgb(var(--accent))]/10
            dark:hover:shadow-[rgb(var(--accent))]/20
            hover:-translate-y-0.5 transition-all duration-200 cursor-default"
          title={skill.tooltip}
        >
          {#if Icon}
            <Icon
              size={22}
              class="flex-shrink-0 text-[rgb(var(--text-muted))] group-hover:text-[rgb(var(--accent))]
                transition-colors duration-200"
            />
          {/if}
          <span class="text-sm font-medium text-[rgb(var(--text-primary))] leading-tight">
            {skill.name}
          </span>

          <!-- Tooltip -->
          <div
            class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5
              bg-[rgb(var(--bg-card))] border border-[rgb(var(--border))]
              text-[rgb(var(--text-secondary))] text-xs whitespace-nowrap rounded-lg shadow-lg
              opacity-0 group-hover:opacity-100 pointer-events-none
              transition-opacity duration-200 z-10"
          >
            {skill.tooltip}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
