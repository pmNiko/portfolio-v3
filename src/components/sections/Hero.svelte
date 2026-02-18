<script lang="ts">
  import { onMount } from 'svelte';
  import { Mail, ArrowRight, Download, Github, Linkedin } from 'lucide-svelte';
  import { t } from '../../stores/language';
  import { language } from '../../stores/language';

  let visible = $state(false);
  let currentLang = $state<'es' | 'en'>('es');

  onMount(() => {
    const unsub = language.subscribe((v) => (currentLang = v));
    // Trigger entrance animation after a short delay
    requestAnimationFrame(() => {
      setTimeout(() => (visible = true), 100);
    });
    return unsub;
  });

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
</script>

<section
  id="home"
  class="relative min-h-screen flex items-center overflow-hidden bg-[rgb(var(--bg-primary))] pt-20"
>
  <!-- Background decoration -->
  <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
    <!-- Gradient orbs -->
    <div
      class="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20 dark:opacity-10
        bg-orange-400 blur-[100px]"
    ></div>
    <div
      class="absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-10 dark:opacity-5
        bg-orange-500 blur-[120px]"
    ></div>

    <!-- Grid pattern -->
    <div
      class="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
      style="background-image: linear-gradient(rgb(var(--text-primary)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--text-primary)) 1px, transparent 1px); background-size: 64px 64px;"
    ></div>
  </div>

  <div class="relative max-w-6xl mx-auto px-6 py-20">
    <div class="max-w-3xl">
      <!-- Greeting chip -->
      <div
        class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgb(var(--border))]
          bg-[rgb(var(--bg-secondary))] mb-6 transition-all duration-700
          {visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}"
        style="transition-delay: 0ms"
      >
        <span class="w-2 h-2 rounded-full bg-[rgb(var(--accent))] animate-pulse"></span>
        <span class="text-sm text-[rgb(var(--text-secondary))] font-medium">
          {$t?.hero?.greeting ?? 'Hola, soy'}
        </span>
      </div>

      <!-- Name -->
      <h1
        class="text-5xl md:text-7xl font-extrabold leading-tight mb-4
          text-[rgb(var(--text-primary))] transition-all duration-700
          {visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}"
        style="transition-delay: 100ms"
      >
        Martín
        <span class="gradient-text block">Nicolás</span>
        Paneblanco
      </h1>

      <!-- Title -->
      <div
        class="transition-all duration-700 {visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}"
        style="transition-delay: 200ms"
      >
        <p class="text-xl md:text-2xl font-semibold text-[rgb(var(--text-secondary))] mb-6">
          {$t?.hero?.title ?? 'Desarrollador de software'}
        </p>
      </div>

      <!-- Description -->
      <p
        class="text-base md:text-lg leading-relaxed text-[rgb(var(--text-secondary))] mb-10 max-w-2xl
          transition-all duration-700
          {visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}"
        style="transition-delay: 300ms"
      >
        {$t?.hero?.description ?? ''}
      </p>

      <!-- CTA Buttons -->
      <div
        class="flex flex-wrap gap-3 transition-all duration-700
          {visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}"
        style="transition-delay: 400ms"
      >
        <!-- Contact button -->
        <button
          onclick={() => scrollTo('contact')}
          class="group inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm
            bg-[rgb(var(--accent))] text-white
            hover:bg-[rgb(var(--accent-hover))] hover:scale-[1.03]
            transition-all duration-200 shadow-lg shadow-[rgb(var(--accent))]/20"
          aria-label="Ir a contacto"
        >
          {$t?.hero?.contactBtn ?? 'Contactar'}
          <Mail size={16} class="group-hover:translate-x-0.5 transition-transform" />
        </button>

        <!-- CV button -->
        <a
          href="https://pmniko.github.io/minimalist-portfolio-json/"
          target="_blank"
          rel="noopener noreferrer"
          class="group inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm
            border-2 border-[rgb(var(--border))] text-[rgb(var(--text-secondary))]
            hover:border-[rgb(var(--accent))] hover:text-[rgb(var(--accent))]
            hover:scale-[1.03] transition-all duration-200"
          aria-label="Ver CV"
        >
          {$t?.hero?.cvBtn ?? 'Ver CV'}
          <Download size={16} class="group-hover:translate-y-0.5 transition-transform" />
        </a>

        <!-- Projects button -->
        <button
          onclick={() => scrollTo('projects')}
          class="group inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm
            border-2 border-[rgb(var(--border))] text-[rgb(var(--text-secondary))]
            hover:border-[rgb(var(--accent))] hover:text-[rgb(var(--accent))]
            hover:scale-[1.03] transition-all duration-200"
          aria-label="Ver proyectos"
        >
          {$t?.hero?.projectsBtn ?? 'Ver proyectos'}
          <ArrowRight size={16} class="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <!-- Social links -->
      <div
        class="flex items-center gap-4 mt-10 transition-all duration-700
          {visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}"
        style="transition-delay: 500ms"
      >
        <a
          href="https://github.com/pmNiko"
          target="_blank"
          rel="noopener noreferrer"
          class="text-[rgb(var(--text-muted))] hover:text-[rgb(var(--accent))] transition-colors duration-200"
          aria-label="GitHub"
        >
          <Github size={20} />
        </a>
        <a
          href="https://linkedin.com/in/nicolás-paneblanco-527108190"
          target="_blank"
          rel="noopener noreferrer"
          class="text-[rgb(var(--text-muted))] hover:text-[rgb(var(--accent))] transition-colors duration-200"
          aria-label="LinkedIn"
        >
          <Linkedin size={20} />
        </a>
        <a
          href="mailto:niko.dev.contact@gmail.com"
          class="text-[rgb(var(--text-muted))] hover:text-[rgb(var(--accent))] transition-colors duration-200"
          aria-label="Email"
        >
          <Mail size={20} />
        </a>
      </div>
    </div>
  </div>

  <!-- Scroll indicator -->
  <div
    class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2
      transition-all duration-1000 delay-700
      {visible ? 'opacity-100' : 'opacity-0'}"
    aria-hidden="true"
  >
    <span class="text-xs text-[rgb(var(--text-muted))]">{$t?.hero?.scrollHint ?? ''}</span>
    <div class="w-px h-8 bg-gradient-to-b from-[rgb(var(--accent))] to-transparent animate-pulse"></div>
  </div>
</section>
