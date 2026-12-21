import { useTranslations } from 'next-intl';
import type { Resume } from './types';

export function useResume() {
  const baseT = useTranslations('base');
  const t = useTranslations('profile');

  const resume: Resume = {
    advantages: [t('advantage1'), t('advantage2'), t('advantage3')],
    profile: {
      name: t('name'),
      gender: 'male',
      phone: '13802720439',
      email: '504405161@qq.com',
      location: baseT('guangzhou'),
      languages: [baseT('mandarin'), baseT('english'), baseT('cantonese')]
    },
    educations: [
      {
        key: 'asu-cs',
        school: {
          name: baseT('asu')
        },
        degree: baseT('master'),
        major: baseT('computerScience'),
        startTime: '2015',
        endTime: '2017'
      },
      {
        key: 'gdufs',
        school: {
          name: baseT('gdufs')
        },
        degree: baseT('bachelor'),
        major: [baseT('computerScience'), baseT('finance')],
        startTime: '2011',
        endTime: '2015'
      }
    ],
    experience: [
      {
        id: 'gci',
        company: t('experience.gci.company'),
        title: baseT('seniorFeEngineer'),
        startTime: '2023.04',
        endTime: baseT('now'),
        projects: [
          {
            name: t('experience.gci.agentos.name'),
            introduction: t('experience.gci.agentos.introduction'),
            startTime: '2026.05',
            endTime: baseT('now'),
            techStack: [
              'Next.js 16',
              'React 19',
              'TypeScript',
              'Tailwind CSS',
              'Turborepo',
              'shadcn/ui',
              'Fastify',
              'Prisma'
            ],
            achievements: [
              t('experience.gci.agentos.achievement1'),
              t('experience.gci.agentos.achievement2'),
              t('experience.gci.agentos.achievement3'),
              t('experience.gci.agentos.achievement4'),
              t('experience.gci.agentos.achievement5')
            ]
          },
          {
            name: t('experience.gci.infra.name'),
            introduction: t('experience.gci.infra.introduction'),
            startTime: '2023.04',
            endTime: '2026.04',
            techStack: [
              'Vue 3',
              'Element Plus',
              'Tailwind CSS',
              'Vite',
              'Monorepo'
            ],
            achievements: [
              t('experience.gci.infra.achievement1'),
              t('experience.gci.infra.achievement2'),
              t('experience.gci.infra.achievement3')
            ]
          }
        ]
      },
      {
        id: 'kingsoft',
        company: t('experience.kingsoft.company'),
        title: baseT('feEngineer'),
        startTime: '2020.08',
        endTime: '2023.02',
        introduction: t('experience.kingsoft.introduction')
      },
      {
        id: 'xiao',
        company: t('experience.xiao.company'),
        title: baseT('feEngineer'),
        startTime: '2019.04',
        endTime: '2020.06',
        introduction: t('experience.xiao.introduction')
      },
      {
        id: 'turing',
        company: t('experience.turing.company'),
        title: baseT('feEngineer'),
        startTime: '2018.07',
        endTime: '2019.04'
      }
    ],
    certifications: [baseT('cet6'), baseT('qcsp')],
    personalProjects: [
      {
        name: t('personalProjects.resume.name'),
        introduction: t('personalProjects.resume.introduction'),
        techStack: [
          'Next.js',
          'React',
          'TypeScript',
          'Tailwind CSS',
          'next-intl'
        ],
        achievements: [t('personalProjects.resume.achievement1')],
        links: ['https://hoishing-lam.github.io/resume']
      }
    ],
    skills: [
      {
        label: baseT('skillAI'),
        items: [
          'Agent Runtime',
          'SSE / WebSocket',
          'Streaming State',
          'MCP',
          'A2UI',
          'Micro-app Sandbox'
        ]
      },
      {
        label: baseT('skillFrontend'),
        items: [
          'React 19',
          'Next.js 16',
          'Vue 3',
          'TypeScript',
          'Tailwind CSS',
          'SWR',
          'Zod',
          'shadcn/ui'
        ]
      },
      {
        label: baseT('skillEngineering'),
        items: [
          'Turborepo',
          'pnpm Monorepo',
          'Component Library',
          'GitLab CI/CD',
          'Node Test Runner',
          'Docker'
        ]
      },
      {
        label: baseT('skillBackend'),
        items: ['Node.js', 'Fastify', 'Prisma']
      }
    ],
    contributions: [t('contribution.contribution1')],
    links: ['https://github.com/hoishing-lam']
  };

  return resume;
}
