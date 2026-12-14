import { projectHref } from "../../libs/configs/site/routes.configs"

type ProjectLinkProps = {
    slug: string
    name: string
}

function ProjectLink({ slug, name }: ProjectLinkProps) {
    return (
        <a className="link link--internal" href={projectHref(slug)}>
            {name}
        </a>
    )
}

export default ProjectLink
