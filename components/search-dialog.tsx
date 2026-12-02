'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Command, Search, X } from 'lucide-react';

import {
  EXPERIENCE_LISTS,
  SERVICES,
  SHOW_CASE_PROJECTS,
  STACK_LISTS,
} from '@/config/site-config';

type SearchItem = {
  title: string;
  description: string;
  category: string;
  href: string;
  keywords?: string;
};

const SEARCH_ITEMS: SearchItem[] = [
  {
    title: 'Início',
    description: 'Apresentação e perfil profissional',
    category: 'Página',
    href: '/#inicio',
    keywords: 'home começo apresentação perfil',
  },
  {
    title: 'Minha experiência',
    description: 'Experiências profissionais e trajetória',
    category: 'Seção',
    href: '/#experiencia',
    keywords: 'trabalho carreira empresas currículo',
  },
  {
    title: 'Tecnologias que utilizo',
    description: 'Ferramentas e tecnologias do meu processo',
    category: 'Seção',
    href: '/#tecnologias',
    keywords: 'stack ferramentas linguagens programação',
  },
  {
    title: 'Meus serviços',
    description: 'Soluções digitais para o seu projeto',
    category: 'Seção',
    href: '/#servicos',
    keywords: 'serviço contratação orçamento',
  },
  {
    title: 'Projetos em destaque',
    description: 'Projetos e soluções desenvolvidas',
    category: 'Seção',
    href: '/#projetos',
    keywords: 'portfolio trabalhos cases',
  },
  {
    title: 'Depoimentos',
    description: 'O que dizem sobre meu trabalho',
    category: 'Seção',
    href: '/#depoimentos',
    keywords: 'avaliações clientes recomendações',
  },
  {
    title: 'Contato',
    description: 'Envie uma mensagem ou solicite um projeto',
    category: 'Página',
    href: '/contact',
    keywords: 'fale comigo email telefone whatsapp',
  },
  {
    title: 'Baixar currículo',
    description: 'Currículo profissional em PDF',
    category: 'Documento',
    href: '/curriculo-ermeson-gomes.pdf',
    keywords: 'cv resume pdf experiência profissional',
  },
  ...SERVICES.map((service) => ({
    title: service.title,
    description: service.description,
    category: 'Serviço',
    href: '/#servicos',
    keywords: 'contratar orçamento solução',
  })),
  ...EXPERIENCE_LISTS.map((experience) => ({
    title: `${experience.title} — ${experience.company}`,
    description: experience.description,
    category: 'Experiência',
    href: '/#experiencia',
    keywords: `${experience.year} ${experience.label}`,
  })),
  ...STACK_LISTS.map((stack) => ({
    title: stack.title,
    description: stack.description,
    category: 'Tecnologia',
    href: '/#tecnologias',
    keywords: stack.link,
  })),
  ...SHOW_CASE_PROJECTS.map((project) => ({
    title: project.title,
    description: project.description,
    category: 'Projeto',
    href: '/#projetos',
    keywords: `${project.type} ${project.theme}`,
  })),
];

function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR');
}

export function SearchTrigger({
  onClick,
  variant = 'mobile',
}: {
  onClick: () => void;
  variant?: 'desktop' | 'mobile';
}) {
  if (variant === 'desktop') {
    return (
      <motion.button
        type='button'
        onClick={onClick}
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        aria-label='Buscar no portfólio'
        title='Buscar no portfólio (Ctrl + K)'
        className='portfolio-search-trigger hidden h-11 w-[clamp(250px,28vw,390px)] shrink-0 items-center justify-between gap-4 rounded-full border border-zinc-300 bg-white/90 px-5 text-left text-sm text-zinc-500 shadow-sm transition-all duration-300 hover:border-zinc-400 hover:bg-white dark:border-white/15 dark:bg-[#171719]/90 dark:text-zinc-400 dark:hover:border-white/25 dark:hover:bg-[#202023] lg:flex'
      >
        <span className='min-w-0 flex-1 truncate'>Buscar serviços, projetos, tecnologias...</span>
        <Search size={20} strokeWidth={2.1} className='shrink-0 text-black dark:text-white' />
      </motion.button>
    );
  }

  return (
    <motion.button
      type='button'
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.04 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      aria-label='Buscar no portfólio'
      title='Buscar no portfólio (Ctrl + K)'
      className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-300 bg-[#f3f3f3] text-black shadow-sm transition-colors duration-300 hover:bg-white dark:border-white/15 dark:bg-[#171719] dark:text-white dark:hover:bg-[#242427] sm:h-11 sm:w-11'
    >
      <Search size={19} strokeWidth={2.1} />
    </motion.button>
  );
}

export default function SearchDialog({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const handleClose = useCallback(() => {
    setQuery('');
    onClose();
  }, [onClose]);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const normalizedQuery = normalize(query.trim());
    if (!normalizedQuery) return SEARCH_ITEMS.slice(0, 8);

    return SEARCH_ITEMS.filter((item) =>
      normalize(
        `${item.title} ${item.description} ${item.category} ${item.keywords ?? ''}`,
      ).includes(normalizedQuery),
    ).slice(0, 10);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className='fixed inset-0 z-[100] flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-md sm:pt-[16vh]'
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) handleClose();
          }}
          role='presentation'
        >
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            role='dialog'
            aria-modal='true'
            aria-label='Buscar no portfólio'
            className='w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-[0_30px_100px_rgba(0,0,0,0.45)] dark:border-white/10 dark:bg-[#131315] dark:text-white'
          >
            <div className='flex items-center gap-3 border-b border-zinc-200 px-4 dark:border-white/10 sm:px-5'>
              <Search size={20} className='shrink-0 text-zinc-500 dark:text-zinc-400' />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder='Buscar serviços, projetos, tecnologias...'
                aria-label='Pesquisar conteúdo do portfólio'
                className='h-14 min-w-0 flex-1 bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-white dark:placeholder:text-zinc-500 sm:text-base'
              />
              <button
                type='button'
                onClick={handleClose}
                aria-label='Fechar busca'
                className='flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white'
              >
                <X size={18} />
              </button>
            </div>

            <div className='max-h-[min(55vh,460px)] overflow-y-auto p-2 sm:p-3'>
              <div className='px-2 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400 dark:text-zinc-500'>
                {query.trim() ? 'Resultados' : 'Acesso rápido'}
              </div>

              {results.length > 0 ? (
                <ul className='space-y-1'>
                  {results.map((item, index) => (
                    <motion.li
                      key={`${item.category}-${item.title}-${index}`}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(index * 0.025, 0.15) }}
                    >
                      <Link
                        href={item.href}
                        onClick={handleClose}
                        className='group flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:hover:bg-white/[0.07]'
                      >
                        <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300'>
                          <Search size={16} />
                        </span>
                        <span className='min-w-0 flex-1'>
                          <span className='flex flex-wrap items-center gap-2'>
                            <span className='text-sm font-semibold text-zinc-900 dark:text-white'>
                              {item.title}
                            </span>
                            <span className='rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-500 dark:bg-white/[0.07] dark:text-zinc-400'>
                              {item.category}
                            </span>
                          </span>
                          <span className='mt-1 block truncate text-xs text-zinc-500 dark:text-zinc-400'>
                            {item.description}
                          </span>
                        </span>
                        <ArrowUpRight size={16} className='shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-500' />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <div className='px-4 py-10 text-center'>
                  <Search className='mx-auto mb-3 text-zinc-400' size={25} />
                  <p className='text-sm font-semibold'>Nenhum resultado encontrado</p>
                  <p className='mt-1 text-xs text-zinc-500 dark:text-zinc-400'>
                    Tente buscar por outro termo.
                  </p>
                </div>
              )}
            </div>

            <div className='flex items-center justify-between border-t border-zinc-200 px-4 py-3 text-[11px] text-zinc-500 dark:border-white/10 dark:text-zinc-500 sm:px-5'>
              <span>Pesquise em todo o portfólio</span>
              <span className='inline-flex items-center gap-1.5'>
                <Command size={12} /> Ctrl / ⌘ + K · Esc para fechar
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
