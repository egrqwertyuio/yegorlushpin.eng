import type { Metadata } from 'next'
import { projectsData } from '@/lib/data'

const projectSlugs = projectsData.flatMap((p) => ('slug' in p && p.slug ? [{ slug: p.slug as string }] : []))

export function generateStaticParams() {
  return projectSlugs
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projectsData.find((p) => 'slug' in p && p.slug === params.slug)
  if (!project) return {}
  return {
    title: `${project.title} | Yegor Lushpin`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: 'article',
      url: `/projects/${params.slug}`,
    },
  }
}

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children
}
