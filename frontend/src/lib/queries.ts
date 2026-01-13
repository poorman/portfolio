// GROQ queries for fetching data from Sanity

export const profileQuery = `*[_type == "profile"][0] {
  _id,
  name,
  title,
  bio,
  image,
  email,
  phone,
  location,
  resume,
  social
}`

export const experiencesQuery = `*[_type == "experience"] | order(order asc) {
  _id,
  company,
  role,
  startDate,
  endDate,
  current,
  description,
  achievements,
  technologies
}`

export const projectsQuery = `*[_type == "project"] | order(order asc) {
  _id,
  title,
  slug,
  description,
  longDescription,
  mainImage,
  images,
  techStack,
  githubUrl,
  liveUrl,
  featured
}`

export const featuredProjectsQuery = `*[_type == "project" && featured == true] | order(order asc) [0...3] {
  _id,
  title,
  slug,
  description,
  mainImage,
  techStack,
  githubUrl,
  liveUrl
}`

export const blogPostsQuery = `*[_type == "blogPost"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  excerpt,
  mainImage,
  publishedAt,
  author->{name, slug, image},
  categories[]->{title, slug},
  tags,
  featured
}`

export const featuredBlogPostsQuery = `*[_type == "blogPost" && featured == true] | order(publishedAt desc) [0...3] {
  _id,
  title,
  slug,
  excerpt,
  mainImage,
  publishedAt,
  author->{name, slug, image},
  categories[]->{title, slug}
}`

export const blogPostBySlugQuery = `*[_type == "blogPost" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  excerpt,
  mainImage,
  body,
  publishedAt,
  author->{name, slug, image, bio},
  categories[]->{title, slug},
  tags,
  seo
}`

export const projectBySlugQuery = `*[_type == "project" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  description,
  longDescription,
  mainImage,
  images,
  techStack,
  githubUrl,
  liveUrl
}`

export const skillsQuery = `*[_type == "skill"] | order(category asc, order asc) {
  _id,
  name,
  category,
  proficiency,
  yearsOfExperience,
  icon
}`

export const testimonialsQuery = `*[_type == "testimonial" && featured == true] {
  _id,
  name,
  role,
  company,
  quote,
  image
}`

export const categoriesQuery = `*[_type == "category"] | order(title asc) {
  _id,
  title,
  slug,
  description
}`

