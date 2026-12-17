import { ButtonLink, PageHeader } from '../components/ui'

export default function NotFound() {
  return (
    <>
      <PageHeader eyebrow="404" title="Page not found" sub="The page you are looking for does not exist." />
      <section className="section">
        <div className="container">
          <ButtonLink to="/">Back to home</ButtonLink>
        </div>
      </section>
    </>
  )
}
