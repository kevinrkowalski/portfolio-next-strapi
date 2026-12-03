// Site content lives in /content as JSON and Markdown (it used to come from a Strapi API).
// Only import this file from getStaticProps/getStaticPaths: it reads files at build time.
import fs from 'fs'
import path from 'path'

import projects from '../content/projects.json'
import skills from '../content/skills.json'
import locations from '../content/locations.json'

const contentDir = path.join(process.cwd(), 'content')

export const getProjects = () => projects

export const getProject = (slug) => projects.find((project) => project.slug === slug) || null

export const getSkills = () => skills

export const getLocations = () => locations

export const getLocation = (slug) => {
  const location = locations.find((item) => item.slug === slug)
  if (!location) return null
  const content = fs.readFileSync(path.join(contentDir, 'locations', location.contentFile), 'utf8')
  return { ...location, content }
}
