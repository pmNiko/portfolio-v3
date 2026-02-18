<script lang="ts">
  import { onMount } from 'svelte';
  import { Mail, Github, Linkedin, Send, CheckCircle, AlertCircle, Loader } from 'lucide-svelte';
  import { t } from '../../stores/language';
  import emailjs from '@emailjs/browser';

  emailjs.init('tjTCVED0LjhPAnVZs');

  let sectionRef: HTMLElement;
  let visible = $state(false);

  // Form state
  let name = $state('');
  let email = $state('');
  let message = $state('');
  let status = $state<'idle' | 'loading' | 'success' | 'error'>('idle');
  let statusMessage = $state('');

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

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (status === 'loading') return;

    status = 'loading';
    statusMessage = '';

    try {
      await emailjs.send('service_nceqg4c', 'template_o9pql6w', {
        from_name: name,
        from_email: email,
        message,
        to_email: 'niko.dev.contact@gmail.com',
      });

      status = 'success';
      statusMessage = $t?.contact?.form?.success ?? '¡Mensaje enviado!';
      name = '';
      email = '';
      message = '';
      setTimeout(() => (status = 'idle'), 6000);
    } catch {
      status = 'error';
      statusMessage = $t?.contact?.form?.error ?? 'Error al enviar.';
    }
  }

  const inputClass =
    `w-full px-4 py-3 rounded-xl border border-[rgb(var(--border))]
    bg-[rgb(var(--bg-secondary))] text-[rgb(var(--text-primary))]
    placeholder:text-[rgb(var(--text-muted))]
    focus:outline-none focus:border-[rgb(var(--accent))]
    focus:ring-2 focus:ring-[rgb(var(--accent))]/20
    transition-all duration-200 text-sm`;
</script>

<section
  bind:this={sectionRef}
  id="contact"
  class="section-padding bg-[rgb(var(--bg-secondary))]"
>
  <div class="max-w-6xl mx-auto">
    <!-- Header -->
    <div
      class="mb-12 transition-all duration-600
        {visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}"
    >
      <h2 class="text-4xl font-bold text-[rgb(var(--text-primary))] mb-3">
        {$t?.contact?.title ?? 'Contacto'}
      </h2>
      <p class="text-[rgb(var(--text-secondary))] max-w-xl">
        {$t?.contact?.subtitle ?? ''}
      </p>
    </div>

    <div class="grid md:grid-cols-2 gap-12">
      <!-- Left: Direct contacts -->
      <div
        class="space-y-6 transition-all duration-700
          {visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}"
        style="transition-delay: 100ms"
      >
        <h3 class="text-lg font-semibold text-[rgb(var(--text-primary))]">
          Medios de contacto
        </h3>

        {#each [
          {
            icon: Mail,
            label: 'niko.dev.contact@gmail.com',
            href: 'mailto:niko.dev.contact@gmail.com',
            ariaLabel: 'Enviar email',
          },
          {
            icon: Github,
            label: 'github.com/pmNiko',
            href: 'https://github.com/pmNiko',
            ariaLabel: 'Perfil de GitHub',
          },
          {
            icon: Linkedin,
            label: 'linkedin.com/in/nicolás-paneblanco-527108190',
            href: 'https://linkedin.com/in/nicolás-paneblanco-527108190',
            ariaLabel: 'Perfil de LinkedIn',
          },
        ] as link}
          <a
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            class="group flex items-center gap-4 p-4 rounded-xl
              border border-[rgb(var(--border))] bg-[rgb(var(--bg-card))]
              hover:border-[rgb(var(--accent))]/50 hover:-translate-y-0.5
              transition-all duration-200"
            aria-label={link.ariaLabel}
          >
            <div
              class="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
                bg-[rgb(var(--bg-secondary))] group-hover:bg-[rgb(var(--accent))]/10
                transition-colors duration-200"
            >
              <link.icon
                size={18}
                class="text-[rgb(var(--text-muted))] group-hover:text-[rgb(var(--accent))]
                  transition-colors duration-200"
              />
            </div>
            <span class="text-sm text-[rgb(var(--text-secondary))] group-hover:text-[rgb(var(--text-primary))]
              transition-colors duration-200 truncate">
              {link.label}
            </span>
          </a>
        {/each}
      </div>

      <!-- Right: Contact form -->
      <div
        class="transition-all duration-700
          {visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}"
        style="transition-delay: 200ms"
      >
        <form
          onsubmit={handleSubmit}
          novalidate
          aria-label="Formulario de contacto"
          class="space-y-4"
        >
          <!-- Name -->
          <div>
            <label
              for="contact-name"
              class="block text-sm font-medium text-[rgb(var(--text-primary))] mb-1.5"
            >
              {$t?.contact?.form?.name ?? 'Nombre'}
              <span class="text-[rgb(var(--accent))]" aria-label="requerido">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              bind:value={name}
              required
              aria-required="true"
              placeholder={$t?.contact?.form?.namePlaceholder ?? 'Tu nombre'}
              class={inputClass}
            />
          </div>

          <!-- Email -->
          <div>
            <label
              for="contact-email"
              class="block text-sm font-medium text-[rgb(var(--text-primary))] mb-1.5"
            >
              {$t?.contact?.form?.email ?? 'Email'}
              <span class="text-[rgb(var(--accent))]" aria-label="requerido">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              bind:value={email}
              required
              aria-required="true"
              placeholder={$t?.contact?.form?.emailPlaceholder ?? 'tu@email.com'}
              class={inputClass}
            />
          </div>

          <!-- Message -->
          <div>
            <label
              for="contact-message"
              class="block text-sm font-medium text-[rgb(var(--text-primary))] mb-1.5"
            >
              {$t?.contact?.form?.message ?? 'Mensaje'}
              <span class="text-[rgb(var(--accent))]" aria-label="requerido">*</span>
            </label>
            <textarea
              id="contact-message"
              bind:value={message}
              required
              aria-required="true"
              rows={5}
              placeholder={$t?.contact?.form?.messagePlaceholder ?? 'Contame sobre tu proyecto...'}
              class="{inputClass} resize-none"
            ></textarea>
          </div>

          <!-- Status messages -->
          {#if status === 'success'}
            <div
              class="flex items-center gap-3 p-4 rounded-xl
                bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400"
              role="alert"
            >
              <CheckCircle size={18} class="flex-shrink-0" />
              <p class="text-sm">{statusMessage}</p>
            </div>
          {/if}

          {#if status === 'error'}
            <div
              class="flex items-center gap-3 p-4 rounded-xl
                bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400"
              role="alert"
            >
              <AlertCircle size={18} class="flex-shrink-0" />
              <p class="text-sm">{statusMessage}</p>
            </div>
          {/if}

          <!-- Submit -->
          <button
            type="submit"
            disabled={status === 'loading'}
            class="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl
              font-semibold text-sm text-white
              bg-[rgb(var(--accent))] hover:bg-[rgb(var(--accent-hover))]
              disabled:opacity-50 disabled:cursor-not-allowed
              hover:scale-[1.02] active:scale-[0.98]
              transition-all duration-200 shadow-lg shadow-[rgb(var(--accent))]/20"
          >
            {#if status === 'loading'}
              <Loader size={16} class="animate-spin" />
              {$t?.contact?.form?.sending ?? 'Enviando...'}
            {:else}
              <Send size={16} />
              {$t?.contact?.form?.send ?? 'Enviar mensaje'}
            {/if}
          </button>
        </form>
      </div>
    </div>
  </div>
</section>
