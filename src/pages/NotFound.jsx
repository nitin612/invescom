import { ButtonLink, PageHeader } from '../components/ui'

export default function NotFound() {
  return (
    <>
      <PageHeader eyebrow="404" title="This page went off the chart" sub="The page you're looking for doesn't exist." />
      <section className="section center">
        <ButtonLink to="/" variant="primary" arrow>
          Back to home
        </ButtonLink>
      </section>
    </>
  )
}
